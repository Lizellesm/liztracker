// Short "how to" reminders for the starting library, keyed by exercise id. Kept apart from the
// library so exercises already saved in settings get them too. Exercises you add yourself have none.
export const HOW_TO: Record<string, string> = {
  // F · Flexibility
  'f-warmup': 'Walk or jog gently until you feel warm and breathe a little faster, but can still talk.',
  'f-hip-circles': 'Stand with hands on hips, feet hip-width apart. Draw slow, big circles with your hips, then go the other way.',
  'f-lunges': 'Step forward and bend both knees gently, keeping the front knee over the ankle. Push up and step through with the other leg.',
  'f-toe-heel': 'Stand tall (hold a chair if needed). Rise up onto your toes, lower, then rock back onto your heels lifting your toes.',
  'f-roll-legs': 'Rest the muscle on the foam roller and roll slowly back and forth using your hands for support. Pause on tight spots.',
  'f-roll-outer-thigh': 'Lie on your side with the roller under the outer thigh, top foot on the floor in front for support. Roll slowly between hip and just above the knee.',
  'f-neck': 'Sit or stand tall. Gently tilt your ear towards your shoulder until you feel a stretch on the other side. Keep shoulders down.',
  'f-upper-back': 'Clasp your hands in front at shoulder height. Round your upper back and push your hands away, letting your head drop.',
  'f-chest': 'Stand in a doorway with forearm on the frame, elbow at shoulder height. Step forward gently until you feel the chest open.',
  'f-shoulder': 'Bring one straight arm across your chest and hug it closer with the other arm, just above the elbow.',
  'f-triceps': 'Reach one hand down behind your head between the shoulder blades. Use the other hand to ease the elbow back gently.',
  'f-lower-back': 'Lie on your back and hug both knees to your chest. Relax your shoulders and breathe.',
  'f-hip-flexor': 'Kneel on one knee with the other foot in front. Tuck your tailbone under and shift forward until you feel the front of the hip stretch.',
  'f-hamstring': 'Sit or lie down with one leg straight. Hinge forward from the hips (or lift the leg) until you feel the back of the thigh. Keep your back long.',
  'f-quad': 'Stand holding support. Bend one knee and hold the foot behind you, knees side by side. Gently tuck your tailbone under.',
  'f-calf': 'Hands on a wall, one foot back with the leg straight and heel down. Lean into the wall until you feel the calf stretch.',

  // A · Aerobic
  'a-easy-walk': 'Walk at a comfortable pace where you could easily chat.',
  'a-brisk-walk': 'Walk with purpose: breathing faster, able to talk but not sing.',
  'a-walk-run-intervals': 'Repeat: jog gently for 2 minutes, then walk for 3. Walking the "jog" parts faster is fine too.',
  'a-incline-intervals': 'Repeat: walk on a modest incline for 3 minutes, then flat for 2. Hold the rails only lightly, if at all.',
  'a-steady': 'Walk or run at a pace you can keep up for the whole time without stopping.',
  'a-long-walk': 'A relaxed outdoor walk. Add hills if you enjoy them.',
  'a-recovery-walk': 'A gentle, slow walk to loosen up. Not a workout.',

  // C · Carry a load: shoulders and arms
  'c-band-external': 'Elbow bent at 90° and tucked against your side, band in hand. Rotate the forearm outward away from your belly, then slowly back.',
  'c-band-internal': 'Elbow bent at 90° and tucked against your side, band anchored to the side. Pull the forearm in across your belly, then slowly back.',
  'c-shoulder-raises': 'With light dumbbells, lift straight arms out to the sides to shoulder height, then in front, then across the body. Lower slowly each time.',
  'c-biceps-curl': 'Stand tall, elbows by your sides. Curl the dumbbell up to your shoulder, then lower slowly.',
  'c-triceps-ext': 'Hold a dumbbell overhead with the elbow pointing up. Bend the elbow to lower it behind your head, then straighten. Hold 3 sec at the top.',
  'c-floor-press': 'Lie on your back, knees bent, upper arms on the floor. Press the dumbbell straight up over your chest, then lower until the elbow touches the floor.',
  'c-row': 'One hand and knee on a bench or chair, back flat. Pull the dumbbell up towards your hip, elbow close to your side, then lower.',

  // Core and lower back
  'c-dead-bug': 'Lie on your back, arms up, knees bent over hips. Press your lower back into the floor, then lower the opposite arm and leg slowly. Hold 3 sec, return, swap.',
  'c-plank': 'Forearms on the floor, elbows under shoulders, body in a straight line from head to heels (or knees). Tighten your tummy and breathe.',
  'c-side-plank': 'Lie on your side, elbow under your shoulder. Lift your hips so your body is in a straight line. Knees bent is easier.',
  'c-side-plank-swing': 'In a side plank, swing the top leg slowly forward and back, keeping your hips lifted.',
  'c-side-plank-lift': 'In a side plank, lift the top leg up and hold, keeping your hips lifted. Lower and repeat.',
  'c-superman': 'Lie on your tummy, arms stretched forward. Lift arms, chest and legs a little off the floor. Hold 5 sec, then lower.',
  'c-crunch': 'Lie on your back, knees bent, hands by your head. Curl your head and shoulders up a little, then lower. Don’t pull on your neck.',
  'c-russian-twist': 'Sit with knees bent, lean back slightly with a long back. Turn your chest and hands to one side, then the other.',
  'c-oblique-twist': 'Lie on your back, knees bent and together. Let both knees drop slowly to one side, then the other, shoulders flat.',
  'c-mountain-climber': 'In a high plank on your hands, bring one knee towards your chest, then swap legs. Keep your hips low.',
  'c-kb-twist': 'Sit or stand holding the kettlebell at your chest. Turn your upper body to one side, then the other, keeping your hips still.',

  // Glutes, quads and knees
  'c-wall-squat': 'Back against a wall, feet a step forward. Slide down a little (a short bend, not deep). Hold 10 sec, then slide up.',
  'c-straight-leg-raise': 'Lie on your back, one knee bent. Tighten the other thigh and lift the straight leg to the height of the bent knee. Hold 5 sec, lower.',
  'c-abduction': 'Lie on your side, bottom knee bent. Lift the top leg straight up towards the ceiling, toes forward. Hold 3 sec, lower slowly.',
  'c-adduction': 'Lie on your side, top foot on the floor in front of the bottom knee. Lift the straight bottom leg up a little. Hold 3 sec, lower.',
  'c-prisoner-squat': 'Hands behind your head, feet shoulder-width. Sit back and down as if into a chair, chest up, then stand.',
  'c-monster-walk': 'Loop band around your legs above the knees or ankles. Knees slightly bent, take small wide steps sideways, keeping the band tight.',
  'c-fire-hydrant': 'On hands and knees, keep the knee bent and lift one leg out to the side, like a dog at a hydrant. Lower slowly.',
  'c-runners-lunge': 'Step one foot far back, front knee bent over the ankle. Lower the back knee a little, then push back up.',
  'c-split-squat': 'Step one foot back. Bend both knees to lower straight down, hold briefly, then push up through the front heel.',
  'c-chair-squat': 'Stand in front of a chair. Sit back slowly until you touch the seat, then stand up, pushing through your heels.',
  'c-glute-bridge': 'Lie on your back, knees bent, feet flat. Squeeze your bottom and lift your hips until your body is straight from knees to shoulders. Lower slowly.',
  'c-step-up': 'Holding a rail or wall, step up onto the step with one foot and straighten up. Step down slowly with the same leg.',

  // Lower legs and ankles
  'c-plantar': 'Sit with the leg straight, band around the ball of the foot, ends in your hands. Point your foot away against the band. Hold 5 sec.',
  'c-dorsi': 'Sit with the band anchored in front and looped over the top of the foot. Pull your toes up towards you. Hold 5 sec.',
  'c-inversion': 'Sit with the band anchored to the outside and looped around the foot. Turn the sole of the foot inward against the band. Hold 5 sec.',
  'c-eversion': 'Sit with the band anchored to the inside and looped around the foot. Turn the sole of the foot outward against the band. Hold 5 sec.',
  'c-shin-raise': 'Stand with your back against a wall, heels a little forward. Lift your toes up towards your shins, then lower.',
  'c-single-shin-raise': 'Like the wall shin raise, but standing on one leg: lift the toes of the standing foot, then lower.',
  'c-heel-step-down': 'Stand on a step on one leg, holding a rail. Bend the standing knee slowly to lower the other heel towards the floor, then straighten.',

  // E · Equilibrium
  'e-stork': 'Stand beside a counter and lift one foot off the floor. Stand tall and look ahead. Use a fingertip on the counter if needed.',
  'e-toe-raise': 'Stand tall near a chair. Rise up onto your toes, hold for a moment, then lower slowly.',
  'e-marching': 'Stand tall near a chair. Lift one knee up towards hip height, lower, then the other, like slow marching.',
  'e-side-raise': 'Stand tall near a chair. Lift one straight leg out to the side, toes forward, then lower slowly.',
  'e-walk-line': 'Beside a wall or counter, walk forward placing the heel of one foot right in front of the toes of the other.',

  // Back & posture: standing
  'b-mountain': 'Stand tall, feet together or hip-width, weight even. Lengthen up through the top of your head, shoulders relaxed down.',
  'b-windmill': 'Feet wide, arms out to the sides. Bend and reach one hand towards the opposite foot, other arm up. Come up and swap.',
  'b-side-bends': 'Stand tall, one arm overhead. Lean gently to the other side, feeling the stretch along your side. Swap.',
  'b-standing-cat-cow': 'Knees soft, hands on thighs. Round your back and tuck your chin, then arch gently and lift your chest. Move with your breath.',
  'b-forward-fold': 'Feet hip-width, knees soft. Hinge forward from the hips and let your head and arms hang. Roll up slowly.',
  'b-pyramid': 'One foot a step in front, both legs fairly straight, hips facing forward. Hinge over the front leg with a long back.',
  'b-warrior-2': 'Feet wide, front foot pointing forward, back foot turned in. Bend the front knee over the ankle, arms out level with the floor, look past the front hand.',
  'b-wall-slides': 'Back against a wall, arms in a "goalpost" shape against it. Slide your arms up and down, keeping them close to the wall.',

  // On all fours
  'b-cat-cow': 'On hands and knees. Breathe out and round your back up like a cat, chin to chest. Breathe in, let your belly sink and lift your head (cow).',
  'b-cat': 'On hands and knees, round your back up towards the ceiling, chin to chest, and hold.',
  'b-bird-dog': 'On hands and knees, reach one arm forward and the opposite leg back, level with your body. Hold, then return. Keep your back flat.',
  'b-child': 'Kneel and sit back on your heels, then fold forward with your forehead on the floor and arms forward or by your sides. Relax.',
  'b-puppy': 'From hands and knees, walk your hands forward and lower your chest towards the floor, keeping your hips above your knees.',
  'b-dolphin': 'On forearms and knees, tuck your toes and lift your hips up and back into an upside-down V. Knees can stay bent.',

  // Planks
  'b-high-plank': 'On your hands, wrists under shoulders, body in a straight line from head to heels (or knees). Tighten your tummy.',
  'b-reverse-plank': 'Sit with legs straight, hands behind your hips, fingers forward. Press down and lift your hips so your body is straight. Bent knees is easier.',

  // Seated
  'b-staff': 'Sit with legs straight in front, feet flexed. Press your hands down beside your hips and sit up tall.',
  'b-seated-forward-bend': 'Sit with legs straight. Lengthen your back, then hinge forward from the hips towards your feet. Knees can bend.',
  'b-head-to-knee': 'Sit with one leg straight and the other foot against the inner thigh. Turn towards the straight leg and fold forward over it.',

  // Lying
  'b-bridge': 'Lie on your back, knees bent, feet flat near your bottom. Lift your hips and hold, shoulders relaxed on the floor.',
  'b-hip-raise': 'Lie on your back, knees bent. Lift your hips up and lower them again in a slow, steady rhythm.',
  'b-sphinx': 'Lie on your tummy, elbows under your shoulders. Press your forearms down and lift your chest gently. Relax your bottom.',
  'b-toe-tap': 'Lie on your back, knees bent over your hips. Keep your lower back pressed down and slowly tap one foot to the floor, then the other.',
  'b-open-book': 'Lie on your side, knees bent, arms straight out in front. Open the top arm up and over to the other side, following it with your eyes. Close slowly.',
};
