// This component acts as a "client" for your micro-frontend.
// It fetches the content from the analytics app and displays it
// inside the main dashboard layout.

async function getAnalyticsContent() {
  try {
    // Fetch the raw HTML from the analytics app running on port 3001.
    // { cache: 'no-store' } ensures you get fresh content on each navigation.
    const res = await fetch('http://localhost:3001', { cache: 'no-store' });
    
    if (!res.ok) {
      return `
        <div>
          <h2>Error: Could not load analytics content.</h2>
          <p>Please make sure the analytics-app is running on port 3001.</p>
        </div>
      `;
    }
    
    const html = await res.text();

    // This is a simple but effective way to extract only the content 
    // from inside the <body> tag of the remote app's HTML.
    const bodyContentMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    const content = bodyContentMatch ? bodyContentMatch[1] : '';

    return content;
  } catch (error) {
    console.error('Failed to fetch analytics content:', error);
    return `
      <div>
        <h2>Error: Could not connect to analytics-app.</h2>
        <p>Please make sure the analytics-app is running on port 3001.</p>
      </div>
    `;
  }
}


export default async function AnalyticsPage() {
  const analyticsContent = await getAnalyticsContent();

  console.log("CC");

  // dangerouslySetInnerHTML is used here to render the HTML string
  // we fetched from the remote application. This is a key part of this
  // micro-frontend pattern.
  return (
    <div dangerouslySetInnerHTML={{ __html: analyticsContent }} />
  );
}
