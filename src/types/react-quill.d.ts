declare module 'react-quill' {
  import React from 'react';
  
  interface ReactQuillProps {
    theme?: string;
    value?: string;
    defaultValue?: string;
    readOnly?: boolean;
    onChange?: (content: string, delta: any, source: string, editor: any) => void;
    onChangeSelection?: (selection: any, source: string, editor: any) => void;
    onFocus?: (range: any, source: string, editor: any) => void;
    onBlur?: (previousRange: any, source: string, editor: any) => void;
    onKeyPress?: (event: any) => void;
    onKeyDown?: (event: any) => void;
    onKeyUp?: (event: any) => void;
    formats?: string[];
    modules?: any;
    placeholder?: string;
    className?: string;
    style?: React.CSSProperties;
    id?: string;
    tabIndex?: number;
    bounds?: string | HTMLElement;
    children?: React.ReactNode;
  }

  class ReactQuill extends React.Component<ReactQuillProps> {}
  export default ReactQuill;
}
