export const name = 'Link with Partial Inline Marks'

export const expectedInput = `[*google* search](https://google.com)

[**google** search](https://google.com)

[***google*** search](https://google.com)

[google *search*](https://google.com)

[*google* **search**](https://google.com)

[*google search*](https://google.com)

[link1](https://one.com) and [link2](https://two.com)`.trim()

export const expectedOutput = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'google',
          marks: [{ type: 'italic' }, { type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
        {
          type: 'text',
          text: ' search',
          marks: [{ type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'google',
          marks: [{ type: 'bold' }, { type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
        {
          type: 'text',
          text: ' search',
          marks: [{ type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'google',
          marks: [
            { type: 'bold' },
            { type: 'italic' },
            { type: 'link', attrs: { href: 'https://google.com', title: null } },
          ],
        },
        {
          type: 'text',
          text: ' search',
          marks: [{ type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'google ',
          marks: [{ type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
        {
          type: 'text',
          text: 'search',
          marks: [{ type: 'italic' }, { type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'google',
          marks: [{ type: 'italic' }, { type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
        {
          type: 'text',
          text: ' ',
          marks: [{ type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
        {
          type: 'text',
          text: 'search',
          marks: [{ type: 'bold' }, { type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'google search',
          marks: [{ type: 'italic' }, { type: 'link', attrs: { href: 'https://google.com', title: null } }],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'link1',
          marks: [{ type: 'link', attrs: { href: 'https://one.com', title: null } }],
        },
        {
          type: 'text',
          text: ' and ',
        },
        {
          type: 'text',
          text: 'link2',
          marks: [{ type: 'link', attrs: { href: 'https://two.com', title: null } }],
        },
      ],
    },
  ],
}
