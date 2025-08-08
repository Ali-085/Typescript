interface BmiArguments {
    weight: number;
    height: number;
}

const argumentParser = (args: string[]): BmiArguments => {
  if (args.length < 4) {
    throw new Error("Not enough arguments");
  }
  if (args.length > 4) {
    throw new Error("Too many arguments");
  }
  const weight: number = Number(args[2]);
  const height: number = Number(args[3]);
  if (isNaN(weight) || isNaN(height)) {
    throw new Error("Invalid arguments");
  }
  return { weight, height };
};

const calculateBMI = (weight: number, height: number): string => {
  const heightInMeters = height / 100;

  const bmi: number = weight / (heightInMeters * heightInMeters);
  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    return "Normal weight";
  } else if (bmi >= 25 && bmi < 29.9) {
    return "Overweight";
  } else {
    return "Obesity";
  }
};

export default calculateBMI;
if (require.main === module) {
  // If this file is run directly, parse arguments and calculate BMI
  try {
    const args: string[] = process.argv;
    const { weight, height }: BmiArguments = argumentParser(args);
    console.log(calculateBMI(weight, height));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error:", error.message);
    }
  }
}