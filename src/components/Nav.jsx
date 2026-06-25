import { memo } from "react";

const Nav = memo(function Nav({ id, data, onChangeMode }) {
  console.log("Nav render");
  const works = data.map(work => (
    <li key={work.id} className="nav-item">
      <a
        href={`/${work.id}`}
        className={`nav-link ${work.id === id ? "active" : ""}`}
        // data-id={d.id}
        onClick={e => {
          // console.log(e.target.dataset.id);
          e.preventDefault();
          onChangeMode(work.id);
        }}
      >
        {work.title}
      </a>
    </li>
  ));
  //list에 출력할 코드 생성

  return (
    <nav>
      <ul className="nav">{works}</ul>
    </nav>
  );
});
export default Nav;