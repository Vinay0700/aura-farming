export const weeklyPlan = {
  0: { 
    title: "Active Rest Day", 
    desc: "Crucial for muscle recovery. Do some light stretching and prep your meals for the week.", 
    exercises: [] 
  },
  1: { 
    title: "Push Day (Chest, Shoulders, Triceps)", 
    desc: "Heavy compound pushing movements. Focus on controlling the weight.",
    exercises: [
      { name: "Barbell or Machine Bench Press", sets: "4 x 8-10", tips: "Keep your feet firmly planted and your shoulder blades retracted into the bench." },
      { name: "Incline Dumbbell Press", sets: "3 x 10-12", tips: "Set the bench to 30 degrees. Squeeze your chest hard at the top." },
      { name: "Dumbbell Overhead Press", sets: "3 x 10", tips: "Sit on a bench with back support. Don't arch your lower back excessively." },
      { name: "Cable Tricep Pushdowns", sets: "3 x 12-15", tips: "Keep your elbows glued to your sides. Only your forearms should move." }
    ]
  },
  2: { 
    title: "Pull Day (Back & Biceps)", 
    desc: "Pulling movements to build a wide back and improve your posture.",
    exercises: [
      { name: "Lat Pulldowns", sets: "4 x 10-12", tips: "Pull the bar down to your upper chest. Don't swing or use momentum." },
      { name: "Seated Cable Rows", sets: "3 x 10-12", tips: "Keep your chest up tall and squeeze your back at the end of the pull." },
      { name: "Cable Face Pulls", sets: "3 x 15", tips: "Great for shoulder health. Pull the rope towards your eyes/nose." },
      { name: "Dumbbell Bicep Curls", sets: "3 x 12", tips: "Keep your elbows stationary. Control the weight on the way down." }
    ]
  },
  3: { 
    title: "Gym Cardio & Core", 
    desc: "Dedicated to burning fat and improving insulin sensitivity.",
    exercises: [
      { name: "Incline Treadmill Walk", sets: "30 Mins", tips: "Set incline to 10-12%, speed to 3-4. Try not to hold onto the handrails!" },
      { name: "Machine or Cable Crunches", sets: "3 x 15-20", tips: "Focus on actually contracting the abs, not just bending over." },
      { name: "Plank Hold", sets: "3 x 45-60 sec", tips: "Keep your core braced tight like someone is going to punch your stomach." }
    ]
  },
  4: { 
    title: "Leg Day (Quads & Hamstrings)", 
    desc: "Leg day burns the most calories because they are your largest muscles. Don't skip it!",
    exercises: [
      { name: "Leg Press", sets: "4 x 10-12", tips: "Place feet shoulder-width apart. DO NOT lock out your knees completely at the top." },
      { name: "Machine Leg Extensions", sets: "3 x 12-15", tips: "Squeeze your quads hard at the very top of the movement." },
      { name: "Seated Hamstring Curls", sets: "3 x 12", tips: "Control the weight on the way back up, don't just let it drop." },
      { name: "Machine Calf Raises", sets: "4 x 15-20", tips: "Pause for a second at the very top and very bottom of every rep." }
    ]
  },
  5: { 
    title: "Upper Body Hypertrophy", 
    desc: "A mix of push and pull with slightly lighter weights and higher reps.",
    exercises: [
      { name: "Machine Chest Press", sets: "3 x 12", tips: "Focus on getting a deep stretch and a hard squeeze." },
      { name: "Assisted Pull-up Machine", sets: "3 x 10", tips: "Control your body weight. Let your lats do the work, not your biceps." },
      { name: "Dumbbell Lateral Raises", sets: "4 x 15", tips: "Lead with your elbows. Pour the dumbbells slightly like water pitchers at the top." },
      { name: "Hammer Curls", sets: "3 x 12", tips: "Hold the dumbbells with a neutral grip (palms facing each other)." }
    ]
  },
  6: { 
    title: "HIIT & Arms", 
    desc: "Quick fat-burning intervals paired with arm isolation.",
    exercises: [
      { name: "Stairmaster or Rower (HIIT)", sets: "15 Mins", tips: "Intervals: 30 seconds going as hard as you can, 30 seconds going very slow." },
      { name: "Cable Skullcrushers", sets: "3 x 12", tips: "Use a rope attachment. Keep your elbows pointing forward." },
      { name: "Cable Preacher Curls", sets: "3 x 12", tips: "Full stretch at the bottom, hard squeeze at the top." }
    ]
  }
};