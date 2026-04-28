import { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useStore } from '../store';
import { consolidateArticles, downloadMarkdown } from '../utils/consolidate';
import toast from 'react-hot-toast';

export function ConsolidationScreen() {
  const articles = useStore((s) => s.articles);
  const navigate = useStore((s) => s.navigate);
  const [showPreview, setShowPreview] = useState(true);

  const consolidated = useMemo(() => consolidateArticles(articles), [articles]);

  const handleDownload = () => {
    const timestamp = new Date().toISOString().slice(0, 10);
    downloadMarkdown(consolidated, `seo-articles-batch-${timestamp}.md`);
    toast.success('Downloaded!');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(consolidated);
      toast.success('Copied to clipboard!');
    } catch {
      toast.error('Copy failed. Use the download button instead.');
    }
  };

  const completedCount = articles.filter((a) => a.status === 'complete').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-6">
        <header className="mb-6">
          <button
            onClick={() => navigate('workspace')}
            className="text-sm text-gray-600 hover:text-gray-900 mb-2"
          >
            ← Back to workspace
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Consolidated Output</h1>
          <p className="text-sm text-gray-600 mt-1">
            {completedCount} article{completedCount !== 1 ? 's' : ''} combined into one markdown document
          </p>
        </header>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex gap-3 mb-4 flex-wrap">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Download as .md
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-md border border-gray-300 text-sm font-medium hover:bg-gray-50"
            >
              Copy to Clipboard
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="ml-auto px-4 py-2 rounded-md border border-gray-300 text-sm font-medium hover:bg-gray-50"
            >
              {showPreview ? 'Show Raw Markdown' : 'Show Rendered Preview'}
            </button>
          </div>

          {showPreview ? (
            <div className="border border-gray-200 rounded-md p-8 bg-white max-h-[70vh] overflow-y-auto">
              <ReactMarkdown
                components={{
                  h1: ({node, ...props}) => (
                    <h1 className="text-3xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-200" {...props} />
                  ),
                  h2: ({node, ...props}) => (
                    <h2 className="text-2xl font-bold text-gray-900 mt-6 mb-3" {...props} />
                  ),
                  h3: ({node, ...props}) => (
                    <h3 className="text-xl font-semibold text-gray-800 mt-5 mb-2" {...props} />
                  ),
                  h4: ({node, ...props}) => (
                    <h4 className="text-lg font-semibold text-gray-800 mt-4 mb-2" {...props} />
                  ),
                  p: ({node, ...props}) => (
                    <p className="text-base text-gray-700 mb-4 leading-relaxed" {...props} />
                  ),
                  ul: ({node, ...props}) => (
                    <ul className="list-disc list-outside ml-6 mb-4 space-y-1 text-gray-700" {...props} />
                  ),
                  ol: ({node, ...props}) => (
                    <ol className="list-decimal list-outside ml-6 mb-4 space-y-1 text-gray-700" {...props} />
                  ),
                  li: ({node, ...props}) => (
                    <li className="leading-relaxed" {...props} />
                  ),
                  strong: ({node, ...props}) => (
                    <strong className="font-semibold text-gray-900" {...props} />
                  ),
                  em: ({node, ...props}) => (
                    <em className="italic" {...props} />
                  ),
                  code: ({node, ...props}) => (
                    <code className="bg-gray-100 text-purple-700 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
                  ),
                  pre: ({node, ...props}) => (
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-md overflow-x-auto text-sm mb-4" {...props} />
                  ),
                  blockquote: ({node, ...props}) => (
                    <blockquote className="border-l-4 border-blue-400 pl-4 italic text-gray-600 my-4" {...props} />
                  ),
                  table: ({node, ...props}) => (
                    <div className="overflow-x-auto mb-4">
                      <table className="min-w-full border-collapse border border-gray-300" {...props} />
                    </div>
                  ),
                  thead: ({node, ...props}) => (
                    <thead className="bg-gray-100" {...props} />
                  ),
                  th: ({node, ...props}) => (
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold text-gray-900" {...props} />
                  ),
                  td: ({node, ...props}) => (
                    <td className="border border-gray-300 px-4 py-2 text-gray-700" {...props} />
                  ),
                  hr: ({node, ...props}) => (
                    <hr className="border-t-2 border-gray-200 my-8" {...props} />
                  ),
                  a: ({node, ...props}) => (
                    <a className="text-blue-600 hover:underline" {...props} />
                  )
                }}
              >
                {consolidated}
              </ReactMarkdown>
            </div>
          ) : (
            <textarea
              value={consolidated}
              readOnly
              rows={30}
              className="w-full font-mono text-xs border border-gray-300 rounded-md p-3 bg-gray-50"
            />
          )}
        </div>
      </div>
    </div>
  );
}