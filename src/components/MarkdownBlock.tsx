import Link from 'next/link'
import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'

type P = {
    text: string
}

export default function MarkdownBlock({ text }: P) {

    // Pre-process text to handle HTML entities and improve formatting
    const processedText = text
    // .replace(/&lt;/g, '<')  // Fix HTML entity encoding <
    // .replace(/&gt;/g, '>')  // Fix HTML entity encoding >
    // .replace(/&amp;/g, '&')  // Fix HTML entity encoding %
    // .replace(/&quot;/g, '"')  // Fix HTML entity encoding ""
    // .replace(/&#39;/g, "'");  // Fix HTML entity encoding '

    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkRehype]}
            rehypePlugins={[rehypeRaw]}
            components={{
                a: ({ href, children }) => (
                    <Link href={href || "#"} className="text-[#86c0d5] hover:text-[#86c0d5]/80 underline" target="_blank">
                        {children}
                    </Link>
                ),
                code: ({ className, children, ...props }) => {
                    // Check if this is inline code (single backtick) or block code (triple backticks)
                    const isInline = !className || !className.includes('language-');

                    if (isInline) {
                        // Inline code styling
                        return (
                            <code className="bg-[#a2171d]/20 text-[#86c0d5] px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                                {children}
                            </code>
                        );
                    } else {
                        // Block code styling
                        return (
                            <code className="block bg-[#0a0a0a]/50 border border-[#86c0d5]/20 rounded p-2 my-2 overflow-x-auto font-mono text-white" {...props}>
                                {children}
                            </code>
                        );
                    }
                },
                blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-[#86c0d5] pl-4 my-2 italic text-white/70">
                        {children}
                    </blockquote>
                ),
                ul: ({ children }) => (
                    <ul className="list-disc list-inside my-2 space-y-1 text-white">
                        {children}
                    </ul>
                ),
                ol: ({ children }) => (
                    <ol className="list-decimal pl-2 my-2 space-y-1 ">
                        {children}
                    </ol>
                ),
                li: ({ children }) => (
                    <li className="ml-4 [&_p]:inline [&_p]:my-0">
                        {children}
                    </li>
                ),
                hr: () => (
                    <hr className="my-4 border-[#86c0d5]/30" />
                ),
                h1: ({ children }) => (
                    <h1 className="text-3xl font-bold text-[#86c0d5] mt-8 mb-4 leading-tight">{children}</h1>
                ),
                h2: ({ children }) => (
                    <h2 className="text-2xl font-semibold text-[#86c0d5] mt-6 mb-3 leading-tight">{children}</h2>
                ),
                h3: ({ children }) => (
                    <h3 className="text-xl font-semibold text-[#86c0d5] mt-5 mb-3 leading-tight">{children}</h3>
                ),
                h4: ({ children }) => (
                    <h4 className="text-lg font-medium text-white mt-4 mb-2 leading-tight">{children}</h4>
                ),
                h5: ({ children }) => (
                    <h5 className="text-base font-medium text-white mt-3 mb-2 leading-tight">{children}</h5>
                ),
                h6: ({ children }) => (
                    <h6 className="text-sm font-medium text-white mt-3 mb-2 leading-tight">{children}</h6>
                ),
                p: ({ children }) => (
                    <p className="text-white/90 mt-2 mb-2 leading-relaxed">
                        {children}
                    </p>
                ),
                table: ({ children }) => (
                    <div className="overflow-x-auto my-4">
                        <table className="min-w-full border-collapse border border-[#86c0d5]/20 bg-[#0a0a0a]/50 rounded-lg">
                            {children}
                        </table>
                    </div>
                ),
                thead: ({ children }) => (
                    <thead className="bg-[#86c0d5]/10">{children}</thead>
                ),
                tbody: ({ children }) => (
                    <tbody className="bg-[#0a0a0a]/30">{children}</tbody>
                ),
                tr: ({ children }) => (
                    <tr className="border-b border-[#86c0d5]/20 hover:bg-[#86c0d5]/5 transition-colors">{children}</tr>
                ),
                th: ({ children }) => (
                    <th className="border border-[#86c0d5]/20 px-4 py-3 text-left text-sm font-semibold text-[#86c0d5] bg-[#86c0d5]/10">
                        {children}
                    </th>
                ),
                td: ({ children }) => (
                    <td className="border border-[#86c0d5]/20 px-4 py-3 text-sm text-white/90">
                        {children}
                    </td>
                )
            }}
        >
            {processedText}
        </ReactMarkdown>
    )
}

