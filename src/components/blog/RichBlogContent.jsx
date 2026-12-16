export default function RichBlogContent({ content }) {
  return (
    <div
      className="
        break-words text-base leading-8 text-slate-600
        md:text-lg
        [&_p]:my-5
        [&_h1]:my-6 [&_h1]:text-3xl [&_h1]:font-bold
        [&_h2]:my-6 [&_h2]:text-2xl [&_h2]:font-bold
        [&_h3]:my-5 [&_h3]:text-xl [&_h3]:font-bold
        [&_h4]:my-4 [&_h4]:font-bold
        [&_strong]:font-bold
        [&_a]:text-violet-700 [&_a]:underline
        [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6
        [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6
        [&_li]:my-2
        [&_blockquote]:my-6
        [&_blockquote]:border-l-4
        [&_blockquote]:border-violet-500
        [&_blockquote]:pl-5
        [&_img]:my-6 [&_img]:h-auto
        [&_img]:max-w-full [&_img]:rounded-2xl
        [&_iframe]:my-6 [&_iframe]:aspect-video
        [&_iframe]:w-full [&_iframe]:rounded-xl
        [&_pre]:overflow-x-auto
        [&_pre]:rounded-xl [&_pre]:bg-slate-100
        [&_pre]:p-4
        [&_hr]:my-8
      "
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
