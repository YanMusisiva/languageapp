'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating voice samples from different teachers.
 *
 * The flow takes teacher names and sample sentences as input, and returns audio data
 * for each teacher, allowing users to compare their accents and pronunciation styles.
 *
 * @exports {
 *   generateVoicePreviews,
 *   VoicePreviewsInput,
 *   VoicePreviewsOutput
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const VoicePreviewsInputSchema = z.object({
  teachers: z.array(z.string()).describe('List of teacher names.'),
  sampleSentence: z.string().describe('The sentence to be spoken by each teacher.'),
});
export type VoicePreviewsInput = z.infer<typeof VoicePreviewsInputSchema>;

const VoicePreviewsOutputSchema = z.record(z.string(), z.string()).describe('A map of teacher names to audio data URIs.');
export type VoicePreviewsOutput = z.infer<typeof VoicePreviewsOutputSchema>;

export async function generateVoicePreviews(input: VoicePreviewsInput): Promise<VoicePreviewsOutput> {
  return voicePreviewComparisonFlow(input);
}

const voicePreviewComparisonFlow = ai.defineFlow(
  {
    name: 'voicePreviewComparisonFlow',
    inputSchema: VoicePreviewsInputSchema,
    outputSchema: VoicePreviewsOutputSchema,
  },
  async input => {
    const voicePreviews: VoicePreviewsOutput = {};

    for (const teacher of input.teachers) {
      try {
        const {media} = await ai.generate({
          model: 'googleai/gemini-2.5-flash-preview-tts',
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              multiSpeakerVoiceConfig: {
                speakerVoiceConfigs: [
                  {
                    speaker: teacher,
                    voiceConfig: {
                      prebuiltVoiceConfig: {voiceName: teacher},
                    },
                  },
                ],
              },
            },
          },
          prompt: `${teacher}: ${input.sampleSentence}`,
        });
        if (!media) {
          throw new Error(`No media returned for teacher ${teacher}`);
        }
        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        voicePreviews[teacher] = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
      } catch (error: any) {
        console.error(`Error generating voice preview for teacher ${teacher}:`, error);
        voicePreviews[teacher] = ''; // Or some default value indicating failure
      }
    }

    return voicePreviews;
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
