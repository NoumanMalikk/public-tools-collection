/**
 * BMI Calculator - Body Mass Index with Health Classifications
 * Used in FitnessProGuide.com
 * 
 * Supports both metric (kg/m) and imperial (lb/in) units
 */

export const UNIT_SYSTEMS = {
  METRIC: 'metric',
  IMPERIAL: 'imperial'
};

/**
 * Calculate BMI
 * @param {number} weight - Weight (kg or lbs)
 * @param {number} height - Height (cm or inches)
 * @param {string} system - 'metric' or 'imperial'
 * @returns {Object} - {bmi, classification, healthRisk, idealWeightRange}
 */
export function calculateBMI(weight, height, system = UNIT_SYSTEMS.METRIC) {
  let bmi;

  if (system === UNIT_SYSTEMS.METRIC) {
    // BMI = weight(kg) / (height(m))^2
    const heightInMeters = height / 100;
    bmi = weight / (heightInMeters * heightInMeters);
  } else {
    // BMI = (weight(lbs) / (height(inches))^2) * 703
    bmi = (weight / (height * height)) * 703;
  }

  const classification = getBMIClassification(bmi);
  const healthRisk = getHealthRisk(bmi);
  const idealWeightRange = getIdealWeightRange(height, system);

  return {
    bmi: parseFloat(bmi.toFixed(1)),
    classification,
    healthRisk,
    idealWeightRange,
    weightStatus: getWeightStatus(weight, idealWeightRange, system)
  };
}

/**
 * Get BMI classification based on WHO standards
 */
export function getBMIClassification(bmi) {
  if (bmi < 16.0) return {
    category: 'Severe Thinness',
    color: 'red',
    emoji: '⚠️'
  };
  if (bmi < 17.0) return {
    category: 'Moderate Thinness',
    color: 'orange',
    emoji: '⚠️'
  };
  if (bmi < 18.5) return {
    category: 'Mild Thinness',
    color: 'yellow',
    emoji: '⚡'
  };
  if (bmi < 25.0) return {
    category: 'Normal',
    color: 'green',
    emoji: '✅'
  };
  if (bmi < 30.0) return {
    category: 'Overweight',
    color: 'yellow',
    emoji: '⚡'
  };
  if (bmi < 35.0) return {
    category: 'Obese Class I',
    color: 'orange',
    emoji: '⚠️'
  };
  if (bmi < 40.0) return {
    category: 'Obese Class II',
    color: 'red',
    emoji: '⚠️'
  };
  return {
    category: 'Obese Class III',
    color: 'darkred',
    emoji: '🚨'
  };
}

/**
 * Get health risk assessment
 */
export function getHealthRisk(bmi) {
  if (bmi < 16.0) return 'Very High Risk';
  if (bmi < 18.5) return 'Increased Risk';
  if (bmi < 25.0) return 'Low Risk';
  if (bmi < 30.0) return 'Increased Risk';
  if (bmi < 35.0) return 'High Risk';
  return 'Very High Risk';
}

/**
 * Calculate ideal weight range for given height
 */
export function getIdealWeightRange(height, system = UNIT_SYSTEMS.METRIC) {
  if (system === UNIT_SYSTEMS.METRIC) {
    const heightInMeters = height / 100;
    const minWeight = 18.5 * (heightInMeters * heightInMeters);
    const maxWeight = 24.9 * (heightInMeters * heightInMeters);
    
    return {
      min: parseFloat(minWeight.toFixed(1)),
      max: parseFloat(maxWeight.toFixed(1)),
      unit: 'kg'
    };
  } else {
    const minWeight = (18.5 * (height * height)) / 703;
    const maxWeight = (24.9 * (height * height)) / 703;
    
    return {
      min: parseFloat(minWeight.toFixed(1)),
      max: parseFloat(maxWeight.toFixed(1)),
      unit: 'lbs'
    };
  }
}

/**
 * Get weight status compared to ideal range
 */
export function getWeightStatus(currentWeight, idealRange, system) {
  if (currentWeight < idealRange.min) {
    const difference = idealRange.min - currentWeight;
    return {
      status: 'underweight',
      message: `You are ${difference.toFixed(1)}${idealRange.unit} below ideal range`,
      target: idealRange.min
    };
  }
  
  if (currentWeight > idealRange.max) {
    const difference = currentWeight - idealRange.max;
    return {
      status: 'overweight',
      message: `You are ${difference.toFixed(1)}${idealRange.unit} above ideal range`,
      target: idealRange.max
    };
  }
  
  return {
    status: 'healthy',
    message: 'You are within the healthy weight range',
    target: currentWeight
  };
}

/**
 * Calculate weight to lose/gain to reach target BMI
 */
export function calculateTargetWeight(height, targetBMI, system = UNIT_SYSTEMS.METRIC) {
  if (system === UNIT_SYSTEMS.METRIC) {
    const heightInMeters = height / 100;
    const targetWeight = targetBMI * (heightInMeters * heightInMeters);
    return {
      weight: parseFloat(targetWeight.toFixed(1)),
      unit: 'kg'
    };
  } else {
    const targetWeight = (targetBMI * (height * height)) / 703;
    return {
      weight: parseFloat(targetWeight.toFixed(1)),
      unit: 'lbs'
    };
  }
}

/**
 * Convert between metric and imperial
 */
export function convertWeight(weight, fromSystem) {
  if (fromSystem === UNIT_SYSTEMS.METRIC) {
    // kg to lbs
    return parseFloat((weight * 2.20462).toFixed(1));
  } else {
    // lbs to kg
    return parseFloat((weight / 2.20462).toFixed(1));
  }
}

export function convertHeight(height, fromSystem) {
  if (fromSystem === UNIT_SYSTEMS.METRIC) {
    // cm to inches
    return parseFloat((height / 2.54).toFixed(1));
  } else {
    // inches to cm
    return parseFloat((height * 2.54).toFixed(1));
  }
}

/**
 * Calculate BMI percentile for age and gender (simplified)
 * Full implementation would use CDC growth charts
 */
export function getBMIPercentile(bmi, age, gender) {
  // This is a simplified version
  // Real implementation would use CDC percentile charts
  return {
    percentile: 'Calculation requires CDC growth chart data',
    note: 'For children and teens (2-20 years), BMI percentiles are more accurate than adult BMI categories'
  };
}

// Example usage
export const exampleCalculations = {
  metric: calculateBMI(70, 175, UNIT_SYSTEMS.METRIC),
  imperial: calculateBMI(154, 69, UNIT_SYSTEMS.IMPERIAL)
};
