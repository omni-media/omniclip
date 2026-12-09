export async function generateSpeech(text: string, voice: string, rate: number) {
	const response = await fetch("/api/voiceover", {
		method: "POST",
		headers: {"content-type": "application/json"},
		body: JSON.stringify({text, voice, rate}),
	})
	if (!response.ok) {
		if (response.status === 401) throw new Error("Sign in to generate a voiceover.")
		throw new Error(await response.text() || "Could not generate voiceover.")
	}
	try { return await response.blob() }
	catch { throw new Error("Voice was generated, but the audio could not be downloaded. Credits were used.") }
}

