import React, { useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  List, ListOrdered, Quote, Code, Heading1, Heading2, Heading3,
  ImageIcon, Link as LinkIcon, RemoveFormatting
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MenuBar = ({ editor, triggerImageUpload }) => {
  if (!editor) return null;

  return (
    <div className="flex flex-wrap gap-2 border p-2 rounded-t-lg bg-gray-50 border-b-0">
      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={editor.isActive("bold") ? "bg-gray-200" : ""}
        aria-label="Bold"
        title="Bold (Ctrl+B)"
      >
        <Bold className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={editor.isActive("italic") ? "bg-gray-200" : ""}
        aria-label="Italic"
        title="Italic (Ctrl+I)"
      >
        <Italic className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={editor.isActive("underline") ? "bg-gray-200" : ""}
        aria-label="Underline"
        title="Underline (Ctrl+U)"
      >
        <UnderlineIcon className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={editor.isActive("strike") ? "bg-gray-200" : ""}
        aria-label="Strikethrough"
        title="Strikethrough"
      >
        <Strikethrough className="h-4 w-4" />
      </Button>

      <div className="h-8 w-px bg-gray-300 mx-1" />

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={editor.isActive("heading", { level: 1 }) ? "bg-gray-200" : ""}
        aria-label="Heading 1"
        title="Heading 1"
      >
        <Heading1 className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={editor.isActive("heading", { level: 2 }) ? "bg-gray-200" : ""}
        aria-label="Heading 2"
        title="Heading 2"
      >
        <Heading2 className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={editor.isActive("heading", { level: 3 }) ? "bg-gray-200" : ""}
        aria-label="Heading 3"
        title="Heading 3"
      >
        <Heading3 className="h-4 w-4" />
      </Button>

      <div className="h-8 w-px bg-gray-300 mx-1" />

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={editor.isActive("bulletList") ? "bg-gray-200" : ""}
        aria-label="Bullet List"
        title="Bullet List"
      >
        <List className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={editor.isActive("orderedList") ? "bg-gray-200" : ""}
        aria-label="Numbered List"
        title="Numbered List"
      >
        <ListOrdered className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={editor.isActive("blockquote") ? "bg-gray-200" : ""}
        aria-label="Blockquote"
        title="Blockquote"
      >
        <Quote className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        className={editor.isActive("codeBlock") ? "bg-gray-200" : ""}
        aria-label="Code Block"
        title="Code Block"
      >
        <Code className="h-4 w-4" />
      </Button>

      <div className="h-8 w-px bg-gray-300 mx-1" />

      <Button
        size="icon"
        variant="outline"
        onClick={() => {
          if (editor.isActive('link')) {
            editor.chain().focus().unsetLink().run();
          } else {
            const url = window.prompt('Enter URL');
            if (url) {
              editor.chain()
                .focus()
                .setLink({ href: url })
                .run();
            }
          }
        }}
        className={editor.isActive('link') ? "bg-gray-200" : ""}
        aria-label="Link"
        title="Insert Link"
      >
        <LinkIcon className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={triggerImageUpload}
        aria-label="Insert Image"
        title="Insert Image"
      >
        <ImageIcon className="h-4 w-4" />
      </Button>

      <div className="h-8 w-px bg-gray-300 mx-1" />

      <Button
        size="icon"
        variant="outline"
        onClick={() => editor.chain().focus().unsetAllMarks().run()}
        aria-label="Clear Formatting"
        title="Clear Formatting"
      >
        <RemoveFormatting className="h-4 w-4" />
      </Button>
    </div>
  );
};

const RichTextEditor = ({ value, onChange }) => {
  const inputFileRef = useRef(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
          HTMLAttributes: {
            class: "font-semibold"
          }
        },
        codeBlock: {
          HTMLAttributes: {
            class: "bg-gray-100 p-4 rounded-md font-mono"
          }
        }
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          target: "_blank",
          rel: "noopener noreferrer",
          class: "text-blue-600 hover:underline"
        }
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-lg max-w-36 h-24 my-4"
        }
      })
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(html === "<p></p>" ? "" : html);
    },
    editorProps: {
      attributes: {
        class: "prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none max-w-none"
      }
    }
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value, editor]);

  const triggerImageUpload = () => {
    inputFileRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = () => {
      if (reader.result) {
        editor
          .chain()
          .focus()
          .setImage({ src: reader.result })
          .run();
      }
    };
    
    reader.onerror = () => {
      console.error("Error reading file:", reader.error);
    };

    reader.readAsDataURL(file);
    e.target.value = null;
  };

  return (
    <div className="rich-text-editor">
      <MenuBar editor={editor} triggerImageUpload={triggerImageUpload} />
      <EditorContent
        editor={editor}
        className="min-h-[200px] border rounded-b-lg p-4 bg-white focus-within:ring-2 focus-within:ring-blue-500"
      />
      <input
        type="file"
        accept="image/*"
        ref={inputFileRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default RichTextEditor;