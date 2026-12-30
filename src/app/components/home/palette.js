/** Index 0 is the text color. Points store an index, so one scene can mix colors. */
export const PALETTE = ['#e9e6dc', '#ffb000', '#ff6b4a', '#3ecf8e', '#5bb8f5', '#ff8fb8', '#c8e04b']

export const PROJECT_COLOR = {
  tidani: 1,
  'password-manager': 2,
  unirideshare: 3,
  alphalens: 4,
  'political-roadmap': 5,
  crawlit: 6,
  styleai: 5,
  drai: 2,
  'travel-planner': 4,
  casino: 3,
}

export const PAGE_COLOR = { about: 4, contact: 2 }

/** Newest job first, matching the path scene from top to bottom. */
export const JOB_COLORS = [1, 3, 5]

/** Skill groups in order, matching the stack scene from top to bottom. */
export const SKILL_COLORS = [1, 2, 3, 4, 5, 6]

export const projectColor = (slug) => PALETTE[PROJECT_COLOR[slug] || 1]
