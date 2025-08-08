const Header = (props: { courseName: string }) => {
  return (
    <header>
      <h1>{props.courseName}</h1>
    </header>
  );
};

export default Header;
