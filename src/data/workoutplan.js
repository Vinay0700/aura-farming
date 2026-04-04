export const weeklyPlan = {
  0: { 
    title: "Complete Rest Day", 
    desc: "Your muscles grow when you rest, not when you lift. Eat protein and hydrate.", 
    exercises: [] 
  },
  1: { 
    title: "Push Day (Chest, Shoulders, Triceps)", 
    desc: "Heavy pushing to build the chest and widen the shoulders.",
    exercises: [
      { name: "Barbell Bench Press", sets: "4 x 8-10", tips: "Feet flat, slight arch in lower back. Control the bar down to your chest." },
      { name: "Incline Dumbbell Press", sets: "3 x 10-12", tips: "Set bench to 30 degrees. Squeeze chest at the top, don't just push." },
      { name: "Cable Crossovers / Pec Deck", sets: "3 x 12-15", tips: "Keep a slight bend in your elbows. Imagine hugging a large tree." },
      { name: "Dumbbell Shoulder Press", sets: "3 x 10", tips: "Don't let your elbows flare too far back. Keep them slightly tucked." },
      { name: "Cable Lateral Raises", sets: "4 x 15", tips: "Use light weight. Lead with your elbows to target the side delts." },
      { name: "Tricep Rope Pushdowns", sets: "3 x 12-15", tips: "Keep elbows glued to your ribs. Pull the rope apart at the bottom." }
    ]
  },
  2: { 
    title: "Pull Day (Back & Biceps)", 
    desc: "Focus on pulling with your elbows to build a wide, thick back.",
    exercises: [
      { name: "Wide Grip Lat Pulldowns", sets: "4 x 8-10", tips: "Pull the bar to your collarbone. Lean back slightly." },
      { name: "Seated Cable Rows", sets: "3 x 10-12", tips: "Keep your chest up. Squeeze shoulder blades together hard." },
      { name: "Rope Face Pulls", sets: "3 x 15", tips: "Pull the rope towards your eyes. Great for posture and shoulder health." },
      { name: "Barbell or EZ-Bar Curls", sets: "3 x 10", tips: "Keep your elbows locked at your sides. No swinging!" },
      { name: "Dumbbell Hammer Curls", sets: "3 x 12", tips: "Palms facing each other. This builds the thickness of the arm." }
    ]
  },
  3: { 
    title: "Leg Day (Quads & Calves)", 
    desc: "The biggest calorie burner of the week. Push through the burn.",
    exercises: [
      { name: "Leg Press or Hack Squat", sets: "4 x 8-10", tips: "Go as deep as your mobility allows. Don't lock knees at the top." },
      { name: "Dumbbell Romanian Deadlifts", sets: "3 x 10-12", tips: "Push your hips back until you feel a deep stretch in your hamstrings." },
      { name: "Machine Leg Extensions", sets: "3 x 15", tips: "Hold and squeeze for 1 second at the very top of the movement." },
      { name: "Seated Leg Curls", sets: "3 x 12", tips: "Control the weight on the way up, don't let it just snap back." },
      { name: "Standing Calf Raises", sets: "4 x 15-20", tips: "Full stretch at the bottom, tiptoes at the top." }
    ]
  },
  4: { 
    title: "Cardio & Core", 
    desc: "Active recovery and waistline management.",
    exercises: [
      { name: "Incline Treadmill Walk", sets: "30 Mins", tips: "Incline 10-12%, Speed 3.0. Do not hold the handrails!" },
      { name: "Cable Crunches", sets: "3 x 15", tips: "Use the rope. Crunch down and blow all your air out." },
      { name: "Hanging Leg/Knee Raises", sets: "3 x 15", tips: "Don't swing. Use your lower abs to pull your knees up." },
      { name: "Plank Hold", sets: "3 x 60 sec", tips: "Keep your hips flat and core braced tight." }
    ]
  },
  5: { 
    title: "Upper Body Hypertrophy", 
    desc: "Mixing push and pull for an incredible upper body pump.",
    exercises: [
      { name: "Machine Chest Press", sets: "3 x 10-12", tips: "Focus strictly on the chest contraction." },
      { name: "Assisted Pull-ups", sets: "3 x 10", tips: "Control your body weight. Let your lats do the pulling." },
      { name: "Dumbbell Lateral Raises", sets: "4 x 15", tips: "Pour the dumbbells slightly like pitchers of water at the top." },
      { name: "Machine Preacher Curls", sets: "3 x 12", tips: "Full stretch at the bottom, hard squeeze at the top." },
      { name: "Overhead Tricep Extensions", sets: "3 x 12", tips: "Use a dumbbell or cable. Keep your elbows pointing up." }
    ]
  },
  6: { 
    title: "Lower Body Pump", 
    desc: "High volume legs to finish the week strong.",
    exercises: [
      { name: "Goblet Squats", sets: "3 x 12", tips: "Hold a dumbbell at your chest. Keep your torso perfectly upright." },
      { name: "Walking Lunges", sets: "3 x 20 steps", tips: "Take long steps to target the glutes, short steps to target quads." },
      { name: "Lying Hamstring Curls", sets: "3 x 15", tips: "Keep your hips pressed flat into the pad." },
      { name: "Seated Calf Raises", sets: "4 x 20", tips: "Go slow. Focus on the stretch at the bottom." }
    ]
  }
};