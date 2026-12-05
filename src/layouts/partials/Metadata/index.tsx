import { SITE_URL } from '@constants/config'
import { FunctionComponent, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'

const Metadata: FunctionComponent = () => {
  const title = 'Delta Harbor Logistics (Demo)'
  const description = 'Demo company profile website for a fictional international logistics company. Dummy data only.'
  const keywords = 'logistics, cargo forwarding, shipment tracking, demo'
  const image = '/logo.svg'
  const url = SITE_URL

  // Inject developer watermark as HTML comment (visible only in Elements inspector)
  useEffect(() => {
    const comment = document.createComment(' Developed by Sandy Putra Pratama - https://www.linkedin.com/in/sandy-putra-pratama-9a911220b ')
    try {
      document.documentElement.insertBefore(comment, document.documentElement.firstChild)
    } catch {
      // fallback to head if needed
      document.head.appendChild(comment)
    }
    return () => {
      if (comment.parentNode) comment.parentNode.removeChild(comment)
    }
  }, [])

  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <meta name='viewport' content='width=device-width, initial-scale=1.0, user-scalable=0' />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:site_name" content={title} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:updated_time" content="1706858550" />
      {/* <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&display=swap" /> */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600" />
      <link rel="icon" type="image/svg+xml" href="/logo.svg" />
    </Helmet>
  )
}

export default Metadata