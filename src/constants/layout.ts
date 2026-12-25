/**
 * Side padding from `md` up: keeps the content of a full-width box centred and at most
 * 1100px wide. The header, the sections and the section links share it.
 */
export const CONTENT_PADDING_X = 'max(2rem, calc((100% - 1100px) / 2))';

/** From here up there is room for the branch line beside the content. */
export const BRANCH_OUTSIDE = '@media (min-width: 1240px)';

/** The centre of the branch line, from the left of the sections' content, which sets it. */
export const BRANCH_X = 'var(--branch-x)';
