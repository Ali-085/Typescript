import type { CoursePart } from './App';
const Part = (props: { courseParts: CoursePart }) => {
    const assertNever = (value: never): never => {
        throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
    };

    switch (props.courseParts.kind) {
        case 'basic':
            return (
                <div>
                    <h2>{props.courseParts.name}</h2>
                    <p>Number of exercises: {props.courseParts.exerciseCount}</p>
                </div>
            );
        case 'group':
            return (
                <div>
                    <h2>{props.courseParts.name}</h2>
                    <p>Number of exercises: {props.courseParts.exerciseCount}</p>
                    <p>Group project count: {props.courseParts.groupProjectCount}</p>
                </div>
            );
        case 'background':
            return (
                <div>
                    <h2>{props.courseParts.name}</h2>
                    <p>Number of exercises: {props.courseParts.exerciseCount}</p>
                    <p>Description: {props.courseParts.description}</p>
                    <p>Background material: {props.courseParts.backgroundMaterial}</p>
                </div>
            );
        case 'special':
            return (
                <div>
                    <h2>{props.courseParts.name}</h2>
                    <p>Number of exercises: {props.courseParts.exerciseCount}</p>
                    <p>Description: {props.courseParts.description}</p>
                    <p>Requirements: {props.courseParts.requirements.join(', ')}</p>
                </div>
            );
        default:
            return assertNever(props.courseParts);
    }
};
export default Part;