export default function Hero() {
    return (
        <>
            <h5>Complete this training program if you want to...</h5>

            <ol className="benefits-list">
                <p><i class="fa-solid fa-chart-line"></i>Follow a simple program and actually see results.</p>
                <p><i class="fa-solid fa-dumbbell"></i>Get fit, strong, healthy, and shredded.</p>
                <p><i class="fa-solid fa-brain"></i>Master gym skills, training hacks, and pro techniques.</p>
                <p><i class="fa-solid fa-level-up-alt"></i>Level up and become a lifelong gym bro.</p>
            </ol>
            <h3 className="text-gradient">The Rules</h3>
            <p>To complete this program, <b>must</b> follow these 3 simple rules:</p>
            <ul className="rules-list">
                <div className="rule-item">
                    <p><b>Rest</b></p>
                    <p>Never skip your rest days—they’re just as important as your workouts!</p>
                </div>
                <div className="rule-item">
                    <p><b>Reps</b></p>
                    <p>Every rep is a pause rep following a <abbr title="2 seconds down - 2 seconds pause - 2 seconds up">2 - 2 - 2</abbr> tempo.</p>
                </div>
                <div className="rule-item">
                    <p><b>Weight*</b></p>
                    <p>Select the maximum weight that allows you to complete the set with good form.</p>
                </div>
            </ul>
            <small>*  Use 75% of your working weight for the first set, 85% for the second set, and your full working weight for the last two sets.</small>
            <h3 className="text-gradient">The Training Plan</h3>
            <p>This training plan uses a structure known as <b>Bro Split</b>, and follows this rotation <i class="fa-solid fa-turn-down"></i></p>
            <p><b><i>Push &rarr; Pull &rarr; Legs &rarr; Repeat</i></b></p>
            <p>Complete all of the workouts below and track your progress along the way.</p>
        </>
    )
}
