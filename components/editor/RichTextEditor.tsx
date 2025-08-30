'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Quote,
  Code,
  Image,
  Eye,
  EyeOff,
  Smile,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  maxLength?: number
  className?: string
}

export function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = "İçeriğini buraya yaz...",
  maxLength = 20000,
  className 
}: RichTextEditorProps) {
  const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const insertMarkdown = (before: string, after: string = '') => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const newValue = value.substring(0, start) + before + selectedText + after + value.substring(end)
    
    onChange(newValue)
    
    // Set cursor position
    setTimeout(() => {
      const newCursorPos = start + before.length + selectedText.length + after.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
      textarea.focus()
    }, 0)
  }

  const toolbarButtons = [
    { icon: Bold, label: 'Kalın', action: () => insertMarkdown('**', '**') },
    { icon: Italic, label: 'İtalik', action: () => insertMarkdown('*', '*') },
    { icon: Quote, label: 'Alıntı', action: () => insertMarkdown('\n> ', '') },
    { icon: Code, label: 'Kod', action: () => insertMarkdown('`', '`') },
    { icon: Link, label: 'Bağlantı', action: () => insertMarkdown('[', '](url)') },
    { icon: List, label: 'Liste', action: () => insertMarkdown('\n- ', '') },
    { icon: ListOrdered, label: 'Numaralı Liste', action: () => insertMarkdown('\n1. ', '') },
    { icon: Image, label: 'Resim', action: () => insertMarkdown('![alt](', ')') },
    { icon: EyeOff, label: 'Spoiler', action: () => insertMarkdown('[spoiler]', '[/spoiler]') },
    { icon: Smile, label: 'Emoji', action: () => insertMarkdown(':smile:', '') },
  ]

  const renderPreview = (text: string) => {
    // Basic Markdown/BBCode rendering for preview
    let html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 rounded">$1</code>')
      .replace(/\[spoiler\](.*?)\[\/spoiler\]/g, '<span class="bg-gray-800 text-gray-800 hover:text-white cursor-pointer transition-colors">$1</span>')
      .replace(/\n> (.*)/g, '<blockquote class="border-l-4 border-gray-300 pl-4 italic">$1</blockquote>')
      .replace(/\n/g, '<br />')
    
    return { __html: html }
  }

  return (
    <div className={cn("border border-gray-200 dark:border-gray-800 rounded-lg", className)}>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center space-x-1">
          {toolbarButtons.map((button) => (
            <Button
              key={button.label}
              variant="ghost"
              size="sm"
              onClick={button.action}
              title={button.label}
              className="h-8 w-8 p-0"
            >
              <button.icon className="h-4 w-4" />
            </Button>
          ))}
        </div>
        
        <div className="flex items-center space-x-2">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'write' | 'preview')}>
            <TabsList className="h-8">
              <TabsTrigger value="write" className="text-xs">Yaz</TabsTrigger>
              <TabsTrigger value="preview" className="text-xs">Önizle</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Editor Content */}
      <div className="min-h-[200px]">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'write' | 'preview')}>
          <TabsContent value="write" className="m-0">
            <Textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="min-h-[200px] border-0 resize-none focus:ring-0 focus:outline-none"
              maxLength={maxLength}
            />
          </TabsContent>
          
          <TabsContent value="preview" className="m-0">
            <div className="p-4 min-h-[200px] prose prose-sm dark:prose-invert max-w-none">
              {value ? (
                <div dangerouslySetInnerHTML={renderPreview(value)} />
              ) : (
                <p className="text-muted-foreground italic">Önizleme için içerik yazın...</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-3 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center space-x-4">
          <span>Markdown ve BBCode desteklenir</span>
        </div>
        
        <div className={cn(
          "font-medium",
          value.length > maxLength * 0.9 && "text-orange-500",
          value.length >= maxLength && "text-red-500"
        )}>
          {value.length} / {maxLength}
        </div>
      </div>
    </div>
  )
}