function NewsDetailsLayout({ children, modal }:
  { modal: React.ReactNode, children: React.ReactNode }) {
  return (
    <>
      {modal}
      {children}
    </>
  );
}

export default NewsDetailsLayout;