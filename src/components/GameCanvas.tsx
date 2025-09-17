import React, { useRef, useEffect } from 'react';
import '../styles/code-editor.css';

interface GameCanvasProps {
  gameState: any;
  characterPosition: { x: number, y: number };
  obstacles?: { x: number, y: number, type: string }[];
  goals?: { x: number, y: number, type: string }[];
  level: number;
  onComplete?: () => void;
  width?: number;
  height?: number;
}

const GameCanvas: React.FC<GameCanvasProps> = ({
  gameState,
  characterPosition,
  obstacles = [],
  goals = [],
  level,
  onComplete,
  width = 800,
  height = 500,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid
    drawGrid(ctx, width, height);
    
    // Draw obstacles
    obstacles.forEach(obstacle => {
      drawObstacle(ctx, obstacle);
    });
    
    // Draw goals
    goals.forEach(goal => {
      drawGoal(ctx, goal);
    });
    
    // Draw character
    drawCharacter(ctx, characterPosition);
    
    // Check if any goal is reached
    const goalReached = goals.some(goal => 
      Math.abs(goal.x - characterPosition.x) < 20 && 
      Math.abs(goal.y - characterPosition.y) < 20
    );
    
    if (goalReached && onComplete) {
      onComplete();
    }
  }, [gameState, characterPosition, obstacles, goals, width, height, onComplete]);
  
  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = '#44475a';
    ctx.lineWidth = 0.5;
    
    // Draw vertical lines
    for (let x = 0; x <= width; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    // Draw horizontal lines
    for (let y = 0; y <= height; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };
  
  const drawObstacle = (ctx: CanvasRenderingContext2D, obstacle: { x: number, y: number, type: string }) => {
    ctx.fillStyle = '#ff5555';
    
    if (obstacle.type === 'wall') {
      ctx.fillRect(obstacle.x - 20, obstacle.y - 20, 40, 40);
    } else if (obstacle.type === 'spike') {
      ctx.beginPath();
      ctx.moveTo(obstacle.x, obstacle.y - 20);
      ctx.lineTo(obstacle.x + 20, obstacle.y + 20);
      ctx.lineTo(obstacle.x - 20, obstacle.y + 20);
      ctx.closePath();
      ctx.fill();
    }
  };
  
  const drawGoal = (ctx: CanvasRenderingContext2D, goal: { x: number, y: number, type: string }) => {
    ctx.fillStyle = '#50fa7b';
    
    if (goal.type === 'gem') {
      ctx.beginPath();
      ctx.moveTo(goal.x, goal.y - 20);
      ctx.lineTo(goal.x + 15, goal.y);
      ctx.lineTo(goal.x, goal.y + 20);
      ctx.lineTo(goal.x - 15, goal.y);
      ctx.closePath();
      ctx.fill();
    } else if (goal.type === 'flag') {
      // Draw flag pole
      ctx.fillStyle = '#f8f8f2';
      ctx.fillRect(goal.x - 2, goal.y - 25, 4, 50);
      
      // Draw flag
      ctx.fillStyle = '#50fa7b';
      ctx.beginPath();
      ctx.moveTo(goal.x, goal.y - 25);
      ctx.lineTo(goal.x + 20, goal.y - 15);
      ctx.lineTo(goal.x, goal.y - 5);
      ctx.closePath();
      ctx.fill();
    }
  };
  
  const drawCharacter = (ctx: CanvasRenderingContext2D, position: { x: number, y: number }) => {
    // Draw character body
    ctx.fillStyle = '#8be9fd';
    ctx.beginPath();
    ctx.arc(position.x, position.y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw character eyes
    ctx.fillStyle = '#282a36';
    ctx.beginPath();
    ctx.arc(position.x - 5, position.y - 5, 3, 0, Math.PI * 2);
    ctx.arc(position.x + 5, position.y - 5, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw character mouth
    ctx.strokeStyle = '#282a36';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(position.x, position.y + 5, 5, 0, Math.PI);
    ctx.stroke();
  };
  
  return (
    <div className="game-canvas">
      <div className="game-canvas-header">
        <span className="text-sm font-medium">Level {level}</span>
        <span className="text-xs text-muted-foreground">Use code to navigate the character to the goal</span>
      </div>
      <div className="game-canvas-content" style={{ width, height }}>
        <canvas 
          ref={canvasRef} 
          width={width} 
          height={height}
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default GameCanvas;
