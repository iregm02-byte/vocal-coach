import streamlit as st
import random

st.set_page_config(
    page_title="Vocal Coach",
    page_icon="🎤",
    layout="centered"
)

GOALS = ["Breathing", "Resonance", "High Notes", "Articulation", "Full Warm-Up"]
RANGES = ["Low", "Medium", "High", "Not sure"]
MINUTES = [5, 10, 15]

RANGE_TIPS = {
    "Low": "Stay in a comfortable low-medium zone and avoid pressing the sound down.",
    "Medium": "Use a balanced range and keep the sound easy and flexible.",
    "High": "Keep the voice light and avoid pushing for volume on higher notes.",
    "Not sure": "Choose comfortable notes only. The exercise should never feel strained."
}

VOCAL_TIPS = [
    "Keep your jaw relaxed and avoid pushing your voice.",
    "Take a calm low breath before each exercise.",
    "If something hurts, stop and rest your voice.",
    "Warm-ups should feel gentle, never forced.",
    "Good singing starts with balanced posture.",
    "Use less volume than you think you need.",
    "Let the breath move before the sound begins."
]

ROUTINES = {
    "Breathing": {
        "Low": [
            "Low breathing with relaxed shoulders",
            "Long S sound in a calm tempo",
            "Long F sound with abdominal support",
            "Short spoken phrases with low breath",
            "Silent inhale through an O-shaped mouth",
            "Slow breath release before singing"
        ],
        "Medium": [
            "Balanced posture and low breathing",
            "Long S sound with steady airflow",
            "Long F sound with gentle support",
            "Breath control on medium phrases",
            "Silent inhale through an O-shaped mouth",
            "Breath preparation before each phrase"
        ],
        "High": [
            "Light body release before breathing",
            "Gentle low breathing without tension",
            "Short S sounds with quick recovery",
            "Soft F sound with relaxed ribs",
            "Breath control before light high sounds",
            "Silent inhale without lifting shoulders"
        ],
        "Not sure": [
            "Comfortable low breathing",
            "Long S sound at an easy pace",
            "Long F sound without forcing",
            "Simple breath control on short phrases",
            "Silent inhale through an O-shaped mouth",
            "Relaxed breathing check"
        ]
    },
    "Resonance": {
        "Low": [
            "Gentle humming on low 3-note patterns",
            "Mmm slides in small thirds",
            "No, no, no chest voice on descending patterns",
            "Forward resonance on comfortable low notes",
            "NG sirens in a low-medium range",
            "Buzzing lips on relaxed notes"
        ],
        "Medium": [
            "Gentle humming on 5-note patterns",
            "Mmm slides in thirds and fifths",
            "No, no, no chest voice on medium patterns",
            "NG sirens through a comfortable range",
            "Forward resonance with relaxed jaw",
            "Buzzing lips on medium notes"
        ],
        "High": [
            "Light humming in a medium-high range",
            "Soft Mmm slides without pushing",
            "NG sirens toward head voice",
            "Forward resonance on light vowels",
            "Gentle 3-note patterns in head voice",
            "Buzzing lips on easy high notes"
        ],
        "Not sure": [
            "Gentle humming on comfortable notes",
            "Mmm slides in a small range",
            "NG sirens without forcing",
            "Forward resonance with relaxed jaw",
            "Simple 3-note resonance patterns",
            "Buzzing lips on easy notes"
        ]
    },
    "High Notes": {
        "Low": [
            "Lip trills on small 3-note patterns",
            "Soft sirens only to a comfortable height",
            "Light head voice exploration",
            "Easy fifth slides without volume",
            "Descending patterns after each high attempt",
            "Gentle vowel exercises in medium range"
        ],
        "Medium": [
            "Lip trills on 5-note scales",
            "Soft sirens through the passaggio",
            "Head voice slides on light vowels",
            "Ascending fifth patterns without pushing",
            "Easy high note patterns with low volume",
            "Descending recovery patterns"
        ],
        "High": [
            "Lip trills on ascending 5-note patterns",
            "Soft sirens in head voice",
            "Light high notes on narrow vowels",
            "Fifth and octave slides if comfortable",
            "Easy agility patterns in upper range",
            "Descending slides to release tension"
        ],
        "Not sure": [
            "Lip trills on comfortable 3-note patterns",
            "Soft sirens without reaching too high",
            "Light head voice sounds",
            "Small ascending patterns",
            "Descending recovery patterns",
            "Easy vowel exercises without force"
        ]
    },
    "Articulation": {
        "Low": [
            "Tongue stretches with relaxed jaw",
            "Ta-ka-pa patterns on low comfortable notes",
            "Clear consonants on spoken rhythm",
            "No-no-no on descending 3-note patterns",
            "Lyric pronunciation in low-medium range",
            "Lip bubbles before fast text"
        ],
        "Medium": [
            "Tongue stretches with steady breath",
            "Ta-ka-pa articulation drills",
            "Fast consonant patterns on 5-note scales",
            "Speaking rhythm practice",
            "Clear lyric pronunciation",
            "No-no-no on medium 3-note patterns"
        ],
        "High": [
            "Light tongue stretches without jaw tension",
            "Ta-ka-pa patterns on light notes",
            "Fast consonants with low volume",
            "Short articulation patterns in upper range",
            "Clear lyrics without pressing",
            "Gentle 3-note articulation drills"
        ],
        "Not sure": [
            "Tongue stretches with relaxed jaw",
            "Simple Ta-ka-pa patterns",
            "Speaking rhythm practice",
            "Clear consonants on comfortable notes",
            "Easy lyric pronunciation",
            "Slow articulation drills"
        ]
    },
    "Full Warm-Up": {
        "Low": [
            "Body release and relaxed shoulders",
            "Low breathing with S sound",
            "Gentle humming on low 3-note patterns",
            "Lip trills in a low-medium range",
            "No, no, no chest resonance",
            "Short song phrase in comfortable range"
        ],
        "Medium": [
            "Body release and posture check",
            "Breathing with S sound",
            "Gentle humming on 5-note patterns",
            "Lip trills on thirds and fifths",
            "NG sirens through comfortable range",
            "Short song phrase practice"
        ],
        "High": [
            "Body release and light posture check",
            "Gentle breathing with S sound",
            "Light humming in medium-high range",
            "Lip trills on ascending patterns",
            "Soft sirens toward head voice",
            "Short song phrase without pushing"
        ],
        "Not sure": [
            "Body release and posture check",
            "Comfortable breathing with S sound",
            "Gentle humming on easy notes",
            "Lip trills on small patterns",
            "NG sirens without forcing",
            "Short song phrase in easy range"
        ]
    }
}


def allocate_minutes(total_minutes, count):
    base = total_minutes // count
    remainder = total_minutes % count
    result = []

    for i in range(count):
        if i < remainder:
            result.append(base + 1)
        else:
            result.append(base)

    return result


def generate_routine(goal, vocal_range, minutes):
    all_exercises = ROUTINES[goal][vocal_range]

    if minutes == 5:
        number_of_exercises = 3
    elif minutes == 10:
        number_of_exercises = 4
    else:
        number_of_exercises = 5

    chosen_exercises = random.sample(all_exercises, number_of_exercises)
    minute_distribution = allocate_minutes(minutes, number_of_exercises)

    routine = []
    for i in range(number_of_exercises):
        routine.append((chosen_exercises[i], minute_distribution[i]))

    return routine


st.markdown(
    """
    <style>
    .main {
        background-color: #F9EEF6;
    }
    .stButton button {
        background-color: #B86FA4;
        color: white;
        border-radius: 12px;
        padding: 0.6rem 1.2rem;
        border: none;
        font-weight: bold;
    }
    .routine-card {
        background-color: #FFFFFF;
        padding: 25px;
        border-radius: 18px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        margin-top: 20px;
    }
    .tip-box {
        background-color: #F6E7F2;
        padding: 15px;
        border-radius: 12px;
        margin-top: 15px;
    }
    </style>
    """,
    unsafe_allow_html=True
)

st.title("🎤 Vocal Coach")
st.subheader("Your Personalized Warm-Up Routine")

st.write(
    "Create a personalized vocal warm-up routine based on your goal, vocal range, and available practice time."
)

st.divider()

goal = st.selectbox(
    "1. What would you like to work on today?",
    GOALS
)

vocal_range = st.selectbox(
    "2. What is your vocal range?",
    RANGES
)

minutes = st.selectbox(
    "3. How much time do you have?",
    MINUTES
)

if st.button("Generate Routine"):
    routine = generate_routine(goal, vocal_range, minutes)
    range_tip = RANGE_TIPS[vocal_range]
    vocal_tip = random.choice(VOCAL_TIPS)

    st.markdown('<div class="routine-card">', unsafe_allow_html=True)

    st.markdown(f"## Today's plan")
    st.write(f"**Goal:** {goal}")
    st.write(f"**Vocal range:** {vocal_range}")
    st.write(f"**Duration:** {minutes} minutes")

    st.markdown("### Recommended exercises")

    for i, item in enumerate(routine):
        exercise, exercise_minutes = item
        st.write(f"**{i + 1}. {exercise}** — {exercise_minutes} min")

    st.markdown(
        f"""
        <div class="tip-box">
        <strong>Range advice:</strong><br>
        {range_tip}
        </div>
        """,
        unsafe_allow_html=True
    )

    st.markdown(
        f"""
        <div class="tip-box">
        <strong>Vocal tip:</strong><br>
        {vocal_tip}
        </div>
        """,
        unsafe_allow_html=True
    )

    st.markdown("</div>", unsafe_allow_html=True)

st.divider()

st.caption(
    "This project was created in Python as a final project for Code in Place. "
    "It uses functions, lists, dictionaries, nested dictionaries, conditionals, loops, and random selection."
)
