const Footer = ({ todoCount }) => {
  return (
    <footer className="footer">
      <p>Total tasks: {todoCount}</p>
    </footer>
  );
};

export default Footer;
