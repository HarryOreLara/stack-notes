1. About the agent
The agent is an Al coding agent working in a code repository. It reads code, runs tools, and makes changes for a developer, then writes a final response to the developer.

2. Your Goal
You'll see a coding-focused user prompt, followed by two possible final responses. If the user prompt asks for code changes, the final response will summarize the code changes implemented in the agent trajectory; if the user prompt does not ask for code changes, it will answer the question about the repository posed by the user prompt.
Please decide which final response a thoughtful developer would prefer, and say what made the difference. We encourage your own editorial judgment: there is no single "right answer.
You will not see the tool calls executed by the agent in its trajectory prior to the final responses. Assume that the two final responses are describing the same agent trajectory. Beğause you do not see the tool calls, you will likely encounter technical terms, jargon, or code references in the final responses with which you are unfamiliar. This is OK. Please (1) read the user prompt very carefully to gain as much context as you can, and (2) try to put yourself in the shoes of the developer working in the repository, in order to determine whether the unfamiliar terms would likely be useful and appropriate to that developer.

3. The Six Axes
As the annotator, do feel free to exercise your discretion and judgement. The goal is to best understand your true preferences, so this list is not a formal rubric. Rather, it is a loose set of guidelines to help shape your thinking. Not every item will be equally important in every pair, and each item centers around your judgement as to what is appropriate for the task at hand.
You'll vote on each axis separately. Choose A is better, About the same, or B is better for each one. "About the same is the right answer when you don't see a meaningful difference on that axis; please don't force a winner just to avoid a tie.
1. Structure, organization and skimmability. Does the response have good, coherent organization that reads well both for a thorough reader working methodically, while also passing the skim check of a vibe coder working fast and skimming the important parts?
2. Concision / detail tradeoff. Does the response include all the details needed to understand, assess, or act on the answer, while avoiding unnecessary information or repetition that overwhelms the user and prevents them from quickly understanding the main takeaways?
3. Al slop. This is up to you as the user to discern. Prefer the response that more resembles human writing, and penalize any of your most hated Al slop-Isms.
4. Visual formatting. Does the format fit the prompt and highlight the key takeaways? No particular style should win automatically - bullet points, numbered lists, Markdown headings, tables, diagrams, bold and italics, and plain paragraphs can all be appropriate. Instead of rewarding heavier formatting, evaluate whether the chosen format makes the response more readable instead of less, and highlights the key takeaways instead of obscuring them.
5. Jargon. Does the response use too many code symbols, references, or highly specific jargon? Penalize overuse of symbols and jargon that are not necessary to answer the user prompt, but reward appropriate and targeted usage that is well contextualized and helps highlight key relevant parts in the codebase. Put yourself in the shoes of the coding agent user in the middle of their session.
6. Tone. Does the response have appropriate tone? This is again up to your judgement, but we are aiming for a tone that is professional but not robotic; knowledgeable and friendly but not sycophantic or sloppy.

4. Your Overall Preference
IMPORTANT - your overall vote does not have to go to the response that won more axes.
The axes are there to guide your thinking, not to decide the overall vote for you. Please don't count the categories and let the count choose the winner. Not every axis matters equally for every prompt, so one important difference - burying a test failure, say, or omitting the answer to the question - can reasonably outweigh several minor ones. If your overall vote goes the other way from most of the axes, that's fine. Just say in your reason what outweighed them."

# After the six axes, pick the response you would rather receive overall:
## A is much better or B is much better: one final response is clearly the better response.
## A is better or B is better: one final response is somewhat better.
## About the same: neither is better overall.

Which response is A or B is random.

# If the task asks you to check your votes
The task will show a warning in one narrow case: at least four axes point one way, none of the axes where you saw a difference points the other way, and your overall vote goes against all of them. Voting against a simple axis majority won't trigger it. The warning isn't saying you're wrong. It asks you to check that you didn't click the wrong overall button, especially because the overall scale runs from A on the left to B on the right.

You can change any vote, or you can tick the box saying your overall vote is intentional and submit it as it stands. If something important really does outweigh all of those axes, your reason should say what it was.

5. Your Reason ("Why?)
In one to three sentences, say what made the difference for you. Point to something specific in the responses, so a reviewer can see what you mean. You don't need to explain every axis; the reason should cover what actually decided the overall vote.
* 'A repeats the file paths in every bullet. B groups the changes by file, so it's easier to scan.
* 'B answers the question in its first sentence. A only gets there at the end."
* "A is better organized, but it never says the tests failed. B puts the failure up front, and that matters more here.

Not enough: 'A is better." (This repeats the rating.) or "B is more well written." (What about it?)


6. Workflow
1. Open the task in Multimango.
2. Read the guidelines in full.
3. Read the user prompt very carefully, then both final responses.
4. Vote on all six axes, choose your overall preference, and write your reason.
5. If the task asks you to check your votes, take a moment to do that before you submit.

7. Skip and Report Broken Item
Skip affects only you, with no penalty. Skip if the prompt or responses are in a language you can't read well, or the content is upsetting for you. Unfamiliar technical terms are not a reason to skip; see section 2.
Report broken item affects everyone, so use it only when the prompt or a response is empty, cut off, or unreadable, or the two responses are identical.














