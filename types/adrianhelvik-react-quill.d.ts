declare module '@adrianhelvik/react-quill' {
  import { ComponentType } from 'react';

  interface ReactQuillProps {
    value?: string;
    onChange?: (value: string) => void;
    options?: {
      theme?: string;
      modules?: {
        toolbar?: any[];
        [key: string]: any;
      };
      formats?: string[];
      placeholder?: string;
      [key: string]: any;
    };
    className?: string;
    style?: React.CSSProperties;
    [key: string]: any;
  }

  const ReactQuill: ComponentType<ReactQuillProps>;
  export default ReactQuill;
} 