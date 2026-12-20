import React from 'react';
import ReactQuill from 'react-quill';
const Quill = (ReactQuill as any).Quill;
import 'react-quill/dist/quill.snow.css';

// Configure custom font sizes in pixels
const Size = Quill.import('attributors/style/size');
Size.whitelist = ['12px', '14px', '16px', '18px', '20px', '24px', '30px', '36px', '48px', '64px', '72px'];
Quill.register(Size, true);

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const modules = {
  toolbar: [
    [{ 'header': [1, 2, false] }],
    [{ 'size': Size.whitelist }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
    [{ 'script': 'sub' }, { 'script': 'super' }],
    [{ 'indent': '-1' }, { 'indent': '+1' }],
    [{ 'direction': 'rtl' }],
    [{ 'color': [] }, { 'background': [] }],
    ['blockquote', 'code-block'],
    ['link'],
    ['clean']
  ],
};

const formats = [
  'header', 'size',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet',
  'script', 'sub', 'super',
  'indent',
  'direction',
  'color', 'background',
  'blockquote', 'code-block',
  'link'
];

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder, className = "" }) => {
  return (
    <div className={`text-editor-wrapper ${className}`}>
      <style>{`
        .text-editor-wrapper {
          position: relative;
        }
        .text-editor-wrapper .ql-toolbar {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1) !important;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          padding: 12px;
          position: relative;
          z-index: 10;
        }
        .text-editor-wrapper .ql-container {
          background: rgba(255, 255, 255, 0.02);
          border-color: rgba(255, 255, 255, 0.1) !important;
          border-bottom-left-radius: 12px;
          border-bottom-right-radius: 12px;
          min-height: 200px;
          font-family: inherit;
          font-size: 16px;
        }
        .text-editor-wrapper .ql-editor {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }
        .text-editor-wrapper .ql-editor.ql-blank::before {
          color: rgba(255, 255, 255, 0.2);
          font-style: normal;
        }
        .text-editor-wrapper .ql-snow .ql-stroke {
          stroke: rgba(255, 255, 255, 0.6);
        }
        .text-editor-wrapper .ql-snow .ql-fill {
          fill: rgba(255, 255, 255, 0.6);
        }
        .text-editor-wrapper .ql-snow .ql-picker {
          color: rgba(255, 255, 255, 0.6);
        }
        .text-editor-wrapper .ql-snow .ql-picker-options {
          background-color: #0f0f0f !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          z-index: 1000 !important;
          border-radius: 8px;
          padding: 8px !important;
        }
        .text-editor-wrapper .ql-snow .ql-picker-item {
          color: rgba(255, 255, 255, 0.6) !important;
        }
        .text-editor-wrapper .ql-snow .ql-picker-item:hover,
        .text-editor-wrapper .ql-snow .ql-picker-item.ql-selected {
          color: #fff !important;
          background-color: rgba(255, 255, 255, 0.1) !important;
        }
        .text-editor-wrapper .ql-snow.ql-toolbar button:hover .ql-stroke,
        .text-editor-wrapper .ql-snow.ql-toolbar button.ql-active .ql-stroke {
          stroke: #fff;
        }
        .text-editor-wrapper .ql-snow.ql-toolbar button:hover .ql-fill,
        .text-editor-wrapper .ql-snow.ql-toolbar button.ql-active .ql-fill {
          fill: #fff;
        }
        /* Custom labels for the header dropdown */
        .ql-snow .ql-picker.ql-header .ql-picker-label::before,
        .ql-snow .ql-picker.ql-header .ql-picker-item::before {
          content: 'Normal' !important;
        }
        .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
        .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
          content: 'Title' !important;
        }
        .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
        .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
          content: 'Subtitle' !important;
        }

        /* Fix for dropdowns being behind other editors or floating UI */
        .text-editor-wrapper:focus-within {
          z-index: 200;
        }
      `}</style>
      <ReactQuill
        theme="snow"
        value={value || ''}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
      />
    </div>
  );
};
