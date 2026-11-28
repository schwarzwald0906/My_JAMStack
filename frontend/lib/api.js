import { createClient } from 'microcms-js-sdk'

export const client = createClient({
  serviceDomain: process.env.SERVICE_DOMAIN,
  apiKey: process.env.API_KEY,
})

// 一覧のカードに使う項目（抜粋は content から作る）
const LIST_FIELDS = 'title,slug,eyecatch,publishDate,categories,content'

export async function getPostBySlug(slug) {
  try {
    const post = await client.get({
      endpoint: 'blogs',
      queries: { filters: `slug[equals]${slug}` },
    })
    return post.contents[0]
  } catch (err) {
    console.log('~~ getPostBySlug ~~')
    console.log(err)
  }
}

export async function getAllSlugs(limit = 100) {
  try {
    const slugs = await client.get({
      endpoint: 'blogs',
      queries: {
        fields: 'title,slug,eyecatch,publishDate',
        orders: '-publishDate',
        limit: limit,
      },
    })
    return slugs.contents
  } catch (err) {
    console.log('~~ getAllSlugs ~~')
    console.log(err)
  }
}

export async function getAllPosts(limit = 100) {
  try {
    const posts = await client.get({
      endpoint: 'blogs',
      queries: {
        fields: LIST_FIELDS,
        orders: '-publishDate',
        limit: limit,
      },
    })
    return posts.contents
  } catch (err) {
    console.log('~~ getAllPosts ~~')
    console.log(err)
  }
}

export async function getAllCategories(limit = 100) {
  try {
    const categories = await client.get({
      endpoint: 'categories',
      queries: {
        fields: 'name,id,slug',
        limit: limit,
      },
    })
    return categories.contents
  } catch (err) {
    console.log('~~ getAllCategories ~~')
    console.log(err)
  }
}
/** 小カテゴリを取得するAPI */
export async function getAllSmallCategories(limit = 100) {
  try {
    const smallCategories = await client.get({
      endpoint: 'smallcategories',
      queries: {
        fields: 'name,id,slug,largecategory',
        limit: limit,
      },
    })
    return smallCategories.contents
  } catch (err) {
    console.log('~~ getAllSmallCategories ~~')
    console.log(err)
  }
}

export async function getAllPostsByCategory(catID, limit = 100) {
  try {
    const posts = await client.get({
      endpoint: 'blogs',
      queries: {
        filters: `categories[equals]${catID}`,
        fields: LIST_FIELDS,
        orders: '-publishDate',
        limit: limit,
      },
    })
    return posts.contents
  } catch (err) {
    console.log('~~ getAllPostsByCategory ~~')
    console.log(err)
  }
}

/**小カテゴリに属している記事を一覧で表示 */

export async function getAllPostsBySmallCategory(catID, limit = 100) {
  try {
    const posts = await client.get({
      endpoint: 'blogs',
      queries: {
        filters: `smallcategories[equals]${catID}`,
        fields: LIST_FIELDS,
        orders: '-publishDate',
        limit: limit,
      },
    })
    return posts.contents
  } catch (err) {
    console.log('~~ getAllPostsBySmallCategory ~~')
    console.log(err)
  }
}

/** 同じカテゴリーの別の記事（記事の最後の「関連記事」用。本文は取らない） */
export async function getRelatedPosts(catID, excludeSlug, limit = 3) {
  try {
    const posts = await client.get({
      endpoint: 'blogs',
      queries: {
        filters: `categories[equals]${catID}[and]slug[not_equals]${excludeSlug}`,
        fields: 'title,slug,eyecatch,publishDate',
        orders: '-publishDate',
        limit: limit,
      },
    })
    return posts.contents
  } catch (err) {
    console.log('~~ getRelatedPosts ~~')
    console.log(err)
    return []
  }
}
