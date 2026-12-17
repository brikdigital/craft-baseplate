import type { LgIcons } from 'lightgallery/types/lg-icons';

import caretLeft from '#/img/icons/ph-caret-left.svg?raw';
import caretRight from '#/img/icons/ph-caret-right.svg?raw';
import dotsThree from '#/img/icons/ph-dots-three.svg?raw';
import x from '#/img/icons/ph-x.svg?raw';

export const lightgalleryIcons: LgIcons = {
	close: x,
	prev: caretLeft,
	next: caretRight,
	more: dotsThree,
};
