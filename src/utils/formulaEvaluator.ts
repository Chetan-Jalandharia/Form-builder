/**
 * Evaluates derived field formulas based on parent field values
 */
export const evaluateDerivedField = (formula: string, parentValues: Record<string, any>): any => {
  try {
    // Create a safe evaluation context with parent values
    const evalContext = { ...parentValues };
    
    // List of allowed functions that can be used in formulas
    const allowedFunctions = {
      // Date functions
      getYear: (date: Date) => date.getFullYear(),
      getMonth: (date: Date) => date.getMonth() + 1,
      getDay: (date: Date) => date.getDate(),
      
      // Math functions
      add: (a: number, b: number) => a + b,
      subtract: (a: number, b: number) => a - b,
      multiply: (a: number, b: number) => a * b,
      divide: (a: number, b: number) => a / b,
      
      // String functions
      concat: (a: string, b: string) => `${a}${b}`,
      uppercase: (str: string) => str.toUpperCase(),
      lowercase: (str: string) => str.toLowerCase(),
      
      // Type conversion
      toNumber: (value: any) => Number(value),
      toString: (value: any) => String(value),
      
      // Utility function to calculate age from birthdate
      calculateAge: (birthdate: Date) => {
        const today = new Date();
        let age = today.getFullYear() - birthdate.getFullYear();
        const monthDiff = today.getMonth() - birthdate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
          age--;
        }
        
        return age;
      }
    };
    
    // Replace field references with actual values in the formula
    let processedFormula = formula;
    for (const fieldName in parentValues) {
      // Use regex to replace all instances of the field name with its value reference
      const regex = new RegExp(`\\b${fieldName}\\b`, 'g');
      
      // If the value is a date object, convert it for the formula
      if (parentValues[fieldName] instanceof Date) {
        processedFormula = processedFormula.replace(regex, `new Date("${parentValues[fieldName].toISOString()}")`);
      } 
      // For other types, stringify if needed
      else if (typeof parentValues[fieldName] === 'string') {
        processedFormula = processedFormula.replace(regex, `"${parentValues[fieldName]}"`);
      } else {
        processedFormula = processedFormula.replace(regex, String(parentValues[fieldName]));
      }
    }
    
    // Create a safe evaluation function
    const evalFunction = new Function(
      ...Object.keys(allowedFunctions),
      `"use strict"; return ${processedFormula};`
    );
    
    // Execute the function with the allowed functions as parameters
    return evalFunction(...Object.values(allowedFunctions));
  } catch (error) {
    console.error('Error evaluating derived field formula:', error);
    return '';
  }
};

/**
 * Validates a formula syntax (basic check)
 */
export const validateFormula = (formula: string): boolean => {
  try {
    // Simple formula validation
    // This is a basic validation, you might want to add more sophisticated checks
    new Function(`"use strict"; return ${formula};`)();
    return true;
  } catch (error) {
    return false;
  }
};
