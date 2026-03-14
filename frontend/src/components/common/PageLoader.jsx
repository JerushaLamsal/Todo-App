const PageLoader = ({ label = "Loading..." }) => {
  return (
    <div className="page-center">
      <div className="loader" />
      <p>{label}</p>
    </div>
  );
};

export default PageLoader;
