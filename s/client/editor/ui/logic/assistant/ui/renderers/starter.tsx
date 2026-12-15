
import {ThreadPrimitive} from "@assistant-ui/react"
import {Captions, Type, WandSparkles, Timer, PanelBottom, ScanSearch} from "lucide-react"

const starterPrompts = [
	{
		icon: Captions,
		title: "Add captions",
		prompt: "Create readable captions for the dialogue in this sequence.",
	},
	{
		icon: Type,
		title: "Add a title card",
		prompt: "Create a title card that fits the style of this video.",
	},
	{
		icon: WandSparkles,
		title: "Polish this edit",
		prompt: "Review this edit and suggest three high-impact improvements before changing anything.",
	},
	{
		icon: Timer,
		title: "Improve the pacing",
		prompt: "Review this sequence and suggest ways to improve its pacing.",
	},
	{
		icon: PanelBottom,
		title: "Create a lower third",
		prompt: "Create a polished lower third for the main subject in this sequence.",
	},
	{
		icon: ScanSearch,
		title: "Find standout moments",
		prompt: "Find the strongest moments in this sequence and explain why they work.",
	},
]

export function StarterPrompts({disabled}: {disabled: boolean}) {
	return <div className="starter-prompts">
		{starterPrompts.map(({title, prompt, icon: Icon}) =>
			<ThreadPrimitive.Suggestion
				key={title}
				className="starter-prompt"
				prompt={prompt}
				disabled={disabled}
				send>
				<Icon size={14} aria-hidden />
				{title}
			</ThreadPrimitive.Suggestion>,
		)}
	</div>
}
