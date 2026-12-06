import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"
import type { RecentNotesOptions } from "./.quartz/plugins"

// Recent Posts lists only blog posts (tagged "blog"), not person or thing notes.
const onlyBlogPosts: RecentNotesOptions["filter"] = (file) => {
  const tags = file.frontmatter?.tags
  const list: unknown[] = Array.isArray(tags) ? tags : [tags]
  return list.includes("blog")
}

ExternalPlugin.RecentNotes({ filter: onlyBlogPosts })

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
