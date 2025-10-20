import Link from 'next/link'
import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

type P = {
    text: string
}

export default function MarkdownBlock({ text }: P) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
                a: ({ href, children }) => (
                    <Link href={href || "#"} className="text-primary hover:underline" target="_blank">
                        {children}
                    </Link>
                ),
                code: ({ className, children, ...props }) => {
                    const isInline = !className || !className.includes('language-');
                    if (isInline) {
                        return (
                            <code className="bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded text-sm" {...props}>
                                {children}
                            </code>
                        );
                    } else {
                        // eslint-disable-next-line @typescript-eslint/no-unused-vars
                        const { ref, ...rest } = props;
                        return (
                            <pre className="block bg-secondary text-secondary-foreground border border-border rounded p-3 my-4 overflow-x-auto text-sm" {...rest}>
                                <code>{children}</code>
                            </pre>
                        );
                    }
                },
                blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-secondary pl-4 my-4 italic text-foreground/70 bg-secondary/20 p-4 rounded-r-lg">
                        {children}
                    </blockquote>
                ),
                ul: ({ children }) => (
                    <ul className="list-disc list-inside my-4 space-y-2 text-foreground">
                        {children}
                    </ul>
                ),
                ol: ({ children }) => (
                    <ol className="list-decimal list-inside my-4 space-y-2 text-foreground">
                        {children}
                    </ol>
                ),
                li: ({ children }) => (
                    <li className="ml-4 [&_p]:inline [&_p]:my-0">
                        {children}
                    </li>
                ),
                hr: () => (
                    <hr className="my-6 border-border" />
                ),
                h1: ({ children }) => (
                    <h1 className="text-3xl font-bold text-foreground mt-8 mb-4 leading-tight border-b-2 border-border pb-2">{children}</h1>
                ),
                h2: ({ children }) => (
                    <h2 className="text-2xl font-semibold text-foreground mt-6 mb-3 leading-tight border-b border-border pb-2">{children}</h2>
                ),
                h3: ({ children }) => (
                    <h3 className="text-xl font-semibold text-foreground mt-5 mb-3 leading-tight">{children}</h3>
                ),
                h4: ({ children }) => (
                    <h4 className="text-lg font-medium text-foreground mt-4 mb-2 leading-tight">{children}</h4>
                ),
                p: ({ children }) => (
                    <p className="text-foreground/90 my-4 leading-relaxed">
                        {children}
                    </p>
                ),
                table: ({ children }) => (
                    <div className="overflow-x-auto my-4 border border-border rounded-lg">
                        <table className="min-w-full border-collapse">
                            {children}
                        </table>
                    </div>
                ),
                thead: ({ children }) => (
                    <thead className="bg-secondary/30">{children}</thead>
                ),
                tr: ({ children }) => (
                    <tr className="border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors">{children}</tr>
                ),
                th: ({ children }) => (
                    <th className="border-b border-border px-4 py-3 text-left text-sm font-semibold text-foreground">
                        {children}
                    </th>
                ),
                td: ({ children }) => (
                    <td className="px-4 py-3 text-sm text-foreground/90">
                        {children}
                    </td>
                )
            }}
        >
            {text}
        </ReactMarkdown>
    )
}

