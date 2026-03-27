/**
 * GPA Calculator - Supporting Multiple Grading Systems
 * Used in AcademicGround.com for LATAM students
 * 
 * Supports:
 * - Percentage (0-100)
 * - Letter grades (A-F)
 * - 4.0 scale
 * - 5.0 scale (Mexican system)
 */

export const GRADING_SYSTEMS = {
  PERCENTAGE: 'percentage',
  LETTER: 'letter',
  FOUR_POINT: '4.0',
  FIVE_POINT: '5.0'
};

/**
 * Convert percentage to 4.0 scale
 */
export function percentageTo4Point(percentage) {
  if (percentage >= 93) return 4.0;
  if (percentage >= 90) return 3.7;
  if (percentage >= 87) return 3.3;
  if (percentage >= 83) return 3.0;
  if (percentage >= 80) return 2.7;
  if (percentage >= 77) return 2.3;
  if (percentage >= 73) return 2.0;
  if (percentage >= 70) return 1.7;
  if (percentage >= 67) return 1.3;
  if (percentage >= 65) return 1.0;
  return 0.0;
}

/**
 * Convert letter grade to 4.0 scale
 */
export function letterTo4Point(letter) {
  const gradeMap = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };
  return gradeMap[letter.toUpperCase()] || 0.0;
}

/**
 * Calculate weighted GPA
 * @param {Array} courses - Array of {credits, grade, system}
 * @returns {Object} - {gpa, totalCredits, gradePoints}
 */
export function calculateGPA(courses, defaultSystem = GRADING_SYSTEMS.PERCENTAGE) {
  if (!courses || courses.length === 0) {
    return { gpa: 0, totalCredits: 0, gradePoints: 0 };
  }

  let totalCredits = 0;
  let totalGradePoints = 0;

  courses.forEach(course => {
    const credits = parseFloat(course.credits) || 0;
    const system = course.system || defaultSystem;
    let gradePoint = 0;

    // Convert to 4.0 scale based on system
    switch (system) {
      case GRADING_SYSTEMS.PERCENTAGE:
        gradePoint = percentageTo4Point(parseFloat(course.grade));
        break;
      case GRADING_SYSTEMS.LETTER:
        gradePoint = letterTo4Point(course.grade);
        break;
      case GRADING_SYSTEMS.FOUR_POINT:
        gradePoint = parseFloat(course.grade);
        break;
      case GRADING_SYSTEMS.FIVE_POINT:
        // Mexican 5.0 to 4.0 conversion
        gradePoint = (parseFloat(course.grade) / 5.0) * 4.0;
        break;
      default:
        gradePoint = 0;
    }

    totalCredits += credits;
    totalGradePoints += gradePoint * credits;
  });

  const gpa = totalCredits > 0 ? (totalGradePoints / totalCredits) : 0;

  return {
    gpa: parseFloat(gpa.toFixed(2)),
    totalCredits,
    gradePoints: parseFloat(totalGradePoints.toFixed(2))
  };
}

/**
 * Calculate semester GPA
 */
export function calculateSemesterGPA(courses) {
  return calculateGPA(courses);
}

/**
 * Calculate cumulative GPA across multiple semesters
 */
export function calculateCumulativeGPA(semesters) {
  const allCourses = semesters.flatMap(semester => semester.courses);
  return calculateGPA(allCourses);
}

/**
 * Calculate what grade is needed in remaining courses to achieve target GPA
 */
export function calculateRequiredGrade(currentGPA, currentCredits, targetGPA, remainingCredits) {
  // (currentGPA * currentCredits + requiredGrade * remainingCredits) / totalCredits = targetGPA
  // Solve for requiredGrade
  
  const totalCredits = currentCredits + remainingCredits;
  const requiredGradePoints = (targetGPA * totalCredits) - (currentGPA * currentCredits);
  const requiredGrade = remainingCredits > 0 ? requiredGradePoints / remainingCredits : 0;
  
  return {
    requiredGPA: parseFloat(Math.max(0, requiredGrade).toFixed(2)),
    isAchievable: requiredGrade <= 4.0,
    percentageNeeded: parseFloat(((requiredGrade / 4.0) * 100).toFixed(1))
  };
}

/**
 * Get GPA classification
 */
export function getGPAClassification(gpa) {
  if (gpa >= 3.9) return { label: 'Summa Cum Laude', color: 'gold' };
  if (gpa >= 3.7) return { label: 'Magna Cum Laude', color: 'silver' };
  if (gpa >= 3.5) return { label: 'Cum Laude', color: 'bronze' };
  if (gpa >= 3.0) return { label: 'Dean\'s List', color: 'blue' };
  if (gpa >= 2.0) return { label: 'Good Standing', color: 'green' };
  return { label: 'Academic Probation', color: 'red' };
}

// Example usage
export const exampleCourses = [
  { credits: 3, grade: 85, system: GRADING_SYSTEMS.PERCENTAGE },
  { credits: 4, grade: 'A', system: GRADING_SYSTEMS.LETTER },
  { credits: 3, grade: 3.7, system: GRADING_SYSTEMS.FOUR_POINT },
  { credits: 3, grade: 4.5, system: GRADING_SYSTEMS.FIVE_POINT }
];
