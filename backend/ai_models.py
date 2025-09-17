import asyncio
import logging
from typing import Dict, Optional, List
from transformers import AutoTokenizer, AutoModelForCausalLM, ConversationPipeline
import torch
from datetime import datetime

logger = logging.getLogger(__name__)

class AIModelManager:
    """Manages multiple AI models for different chatbot functionalities"""
    
    def __init__(self):
        self.models = {}
        self.tokenizers = {}
        self.pipelines = {}
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        logger.info(f"Using device: {self.device}")
        
        # Define model configurations
        self.model_configs = {
            "llama": {
                "name": "meta-llama/Llama-2-7b-chat-hf",
                "type": "mentor",
                "description": "Deep guidance and logic-building walkthroughs"
            },
            "blenderbot": {
                "name": "facebook/blenderbot-3B",
                "type": "coach", 
                "description": "Interactive coaching and personalized learning"
            },
            "dialogpt": {
                "name": "microsoft/DialoGPT-medium",
                "type": "assistant",
                "description": "Quick tips and motivational support"
            }
        }
    
    async def initialize_models(self):
        """Initialize all AI models asynchronously"""
        logger.info("Initializing AI models...")
        
        # Start with DialoGPT as it's lighter and more reliable
        await self.load_model("dialogpt")
        
        # Try to load other models (they might require more resources)
        try:
            await self.load_model("blenderbot")
        except Exception as e:
            logger.warning(f"Could not load BlenderBot: {e}")
        
        # Llama might require special access or more resources
        try:
            await self.load_model("llama")
        except Exception as e:
            logger.warning(f"Could not load Llama: {e}")
    
    async def load_model(self, model_key: str) -> bool:
        """Load a specific model"""
        if model_key not in self.model_configs:
            logger.error(f"Unknown model key: {model_key}")
            return False
        
        try:
            config = self.model_configs[model_key]
            model_name = config["name"]
            
            logger.info(f"Loading {model_key} model: {model_name}")
            
            # Load tokenizer
            tokenizer = AutoTokenizer.from_pretrained(model_name)
            if tokenizer.pad_token is None:
                tokenizer.pad_token = tokenizer.eos_token
            
            # Load model
            model = AutoModelForCausalLM.from_pretrained(
                model_name,
                torch_dtype=torch.float16 if self.device == "cuda" else torch.float32,
                device_map="auto" if self.device == "cuda" else None,
                low_cpu_mem_usage=True
            )
            
            if self.device == "cpu":
                model = model.to(self.device)
            
            # Store model and tokenizer
            self.models[model_key] = model
            self.tokenizers[model_key] = tokenizer
            
            logger.info(f"Successfully loaded {model_key} model")
            return True
            
        except Exception as e:
            logger.error(f"Error loading {model_key} model: {e}")
            return False
    
    async def unload_model(self, model_key: str) -> bool:
        """Unload a specific model to free memory"""
        try:
            if model_key in self.models:
                del self.models[model_key]
            if model_key in self.tokenizers:
                del self.tokenizers[model_key]
            if model_key in self.pipelines:
                del self.pipelines[model_key]
            
            # Force garbage collection
            if torch.cuda.is_available():
                torch.cuda.empty_cache()
            
            logger.info(f"Successfully unloaded {model_key} model")
            return True
        except Exception as e:
            logger.error(f"Error unloading {model_key} model: {e}")
            return False
    
    def get_loaded_models(self) -> List[str]:
        """Get list of currently loaded models"""
        return list(self.models.keys())
    
    def get_models_status(self) -> List[Dict]:
        """Get status of all configured models"""
        status_list = []
        for key, config in self.model_configs.items():
            status_list.append({
                "model_name": key,
                "status": "loaded" if key in self.models else "not_loaded",
                "loaded": key in self.models,
                "description": config["description"],
                "type": config["type"]
            })
        return status_list
    
    async def generate_response(self, model_key: str, prompt: str, max_length: int = 512) -> str:
        """Generate response using specified model"""
        if model_key not in self.models:
            raise ValueError(f"Model {model_key} is not loaded")
        
        try:
            model = self.models[model_key]
            tokenizer = self.tokenizers[model_key]
            
            # Prepare input
            inputs = tokenizer.encode(prompt, return_tensors="pt").to(self.device)
            
            # Generate response
            with torch.no_grad():
                outputs = model.generate(
                    inputs,
                    max_length=max_length,
                    num_return_sequences=1,
                    temperature=0.7,
                    do_sample=True,
                    pad_token_id=tokenizer.eos_token_id,
                    attention_mask=inputs.ne(tokenizer.pad_token_id)
                )
            
            # Decode response
            response = tokenizer.decode(outputs[0], skip_special_tokens=True)
            
            # Remove the original prompt from response
            if prompt in response:
                response = response.replace(prompt, "").strip()
            
            return response
            
        except Exception as e:
            logger.error(f"Error generating response with {model_key}: {e}")
            raise
    
    def get_best_model_for_task(self, bot_type: str) -> Optional[str]:
        """Get the best available model for a specific task type"""
        # Map bot types to preferred models
        type_mapping = {
            "mentor": ["llama", "blenderbot", "dialogpt"],
            "coach": ["blenderbot", "llama", "dialogpt"], 
            "assistant": ["dialogpt", "blenderbot", "llama"],
            "general": ["dialogpt", "blenderbot", "llama"]
        }
        
        preferred_models = type_mapping.get(bot_type, ["dialogpt", "blenderbot", "llama"])
        
        # Return first available model
        for model_key in preferred_models:
            if model_key in self.models:
                return model_key
        
        return None
