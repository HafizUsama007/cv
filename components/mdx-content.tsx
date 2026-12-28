import { JSX } from 'react'
import { highlight } from 'sugar-high'
import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'

import Counter from '@/components/counter'

function Code({ children, ...props }: any) {
  let codeHTML = highlight(children)
  return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />
}

const components = {
  code: Code,
  Counter
}

export default function MDXContent(
  props: JSX.IntrinsicAttributes & MDXRemoteProps
) {
  return (
    <MDXRemote
      {...props}
      options={{
        ...props.options,
        mdxOptions: {
          ...props.options?.mdxOptions,
          // Tables, task lists and autolinks. Single tildes stay literal (~$35).
          remarkPlugins: [
            [remarkGfm, { singleTilde: false }],
            ...(props.options?.mdxOptions?.remarkPlugins ?? [])
          ]
        }
      }}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
