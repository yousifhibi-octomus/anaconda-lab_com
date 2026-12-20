import { 
  TextEditorBlock, ImageBlock, ModelBlock, VideoBlock, QuoteBlock, SeparatorBlock, SplitBlock, GalleryBlock
} from './blocks/BlockComponents';

export const BlockEditor = (props: any) => {
  const { block } = props;

  switch (block.type) {
    case 'text':
      return <div className="max-w-3xl"><TextEditorBlock id={block.id} content={block.content} onChange={(val: string) => props.updateBlock(props.idx, val)} /></div>;
    case 'image':
      return <ImageBlock {...props} />;
    case 'model':
      return <ModelBlock {...props} />;
    case 'video':
      return <VideoBlock {...props} />;
    case 'quote':
      return <QuoteBlock {...props} />;
    case 'separator':
      return <SeparatorBlock {...props} />;
    case 'split':
      return <SplitBlock {...props} />;
    case 'gallery':
      return <GalleryBlock {...props} />;
    default:
      return null;
  }
};
