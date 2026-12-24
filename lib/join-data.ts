import facts from '@/lib/protocol-facts.json';

/**
 * What a person pastes to an agent that was given an invite link; `<link>` stands for the link. Generated from
 * the ace-skill reference `references/invite-peer.md`, so the skill and the site carry the same words.
 */
export const INVITE_PROMPT: string = facts.invitePrompt;
