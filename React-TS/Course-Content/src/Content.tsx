import Part from './Part';
import type { CoursePart } from './App';
const Content = (props: { courseParts: CoursePart[] }) => {

  return (
        <div>
        {props.courseParts.map((part) => (
          <Part key={part.name} courseParts={part} />
        ))}
        </div>
  );
};

export default Content;
