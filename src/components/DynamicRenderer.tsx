import React from 'react';
import { DynamicBlock } from './DynamicBlock';

interface Block {
  id: string;
  type: 'text' | 'image' | 'model' | 'split' | 'video' | 'gallery' | 'quote' | 'separator';
  content: string;
  imageUrl?: string;
  modelUrl?: string;
  splitType?: 'image' | 'model';
  reverse?: boolean;
  width?: number;
  height?: number;
  size?: 'small' | 'medium' | 'big' | 'long';
  gallery?: (string | { url: string, wide?: boolean, width?: number, height?: number, type?: 'image' | 'model', caption?: string, size?: string })[];
  align?: 'left' | 'center' | 'right';
  objectFit?: 'cover' | 'contain';
  autoRotate?: boolean;
  author?: string;
  caption?: string;
}

interface DynamicRendererProps {
  blocks: Block[];
  allImages?: { url: string; description: string }[];
}

/**
 * DynamicRenderer: A versatile block-based layout engine.
 * Renders a diverse set of content blocks with support for interactive 3D experiences.
 */
const DynamicRenderer: React.FC<DynamicRendererProps> = ({ blocks, allImages }) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="dynamic-content space-y-16">
      {blocks.map((block) => (
        <div key={block.id} className="block-item">
          <DynamicBlock block={block} allImages={allImages} />
        </div>
      ))}
    </div>
  );
};

export default DynamicRenderer;
