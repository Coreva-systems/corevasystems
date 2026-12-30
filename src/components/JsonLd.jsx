// Facts for search engines and AI assistants. A plain script tag, so it is in the
// page itself and can be read without running any JavaScript.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
