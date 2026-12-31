/**
 * A paragraph or a list item. The text accepts links written as `[label](address)`.
 */
export interface TextItem {
  /** First words, in bold. */
  lead?: string
  text: string
}

/** A list of items makes a bulleted list; a single item makes a paragraph. */
export type TextBlock = TextItem | TextItem[]

export interface TextPageSection {
  id: string
  title: string
  blocks: TextBlock[]
}

/** A page made only of text, such as the one about accessibility. */
export interface TextPage {
  heading: string
  intro: string
  sections: TextPageSection[]
}
