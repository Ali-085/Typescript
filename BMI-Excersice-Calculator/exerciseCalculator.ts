export interface ExerciseCalculator {
  days: number;
  target: number;
  trainingDays?: number;
  average?: number;
  success?: boolean;
  rating?: number;
  ratingDescription?: string;
}

export interface ExerciseArguments {
  exerciseHours: number[];
  target: number;
}

const parseArguments = (args: string[]): ExerciseArguments => {
  if (args.length < 4){
    throw new Error("Not enough arguments");
  }
    const exerciseHours: number[] = args.slice(3, args.length).map(arg => {
    const hours: number = Number(arg);
    if (isNaN(hours)) throw new Error("Invalid exercise hours");
    return hours;
  });

  const target = Number(args[2]);
  if (isNaN(target)) throw new Error("Invalid target");
  return { exerciseHours, target };
};

const calculateExercise = (args: ExerciseArguments): ExerciseCalculator => {
    const { exerciseHours, target } = args;
    const trainingDays: number = exerciseHours.filter(hours => hours > 0).length;
    const totalHours: number = exerciseHours.reduce((sum, hours) => sum + hours, 0);
    const averageHours: number = totalHours / exerciseHours.length;
    const success: boolean = averageHours >= target;
    const rating: number = success ? 3 : averageHours >= target * 0.75 ? 2 : 1;
    const ratingDescription: string = success ? "Great job! You are meeting your target." : averageHours >= target * 0.75 ? "Good effort, but you can do better." : "You need to exercise more.";
    return {
        days: exerciseHours.length,
        target,
        trainingDays,
        average: averageHours,
        success,
        rating,
        ratingDescription
    };
};

export default calculateExercise;

if (require.main === module) {
  try {
      const args: string[] = process.argv;
      const parsedArgs: ExerciseArguments = parseArguments(args);
      const result: ExerciseCalculator = calculateExercise(parsedArgs);
      console.log(result);
  } catch (error: unknown) {
      if (error instanceof Error) {
          console.error("Error:", error.message);
      }
  }
};