export interface Content {
	id: string;
	[field: string]: unknown;
}

const paragraphs = (...lines: string[]): string =>
	lines.map((line) => `<p>${line}</p>`).join("");

// Enough posts to fill more than one page of the list, in no particular order
// so that sorting is the server's job.
export const blogs: Content[] = [
	{
		id: "spring-recital",
		title: "春の発表会を開催しました",
		date: "2026-04-12T01:00:00.000Z",
		content: `<h2>当日の様子</h2>${paragraphs(
			"たくさんの方にお越しいただき、ありがとうございました。",
			"次回の発表会は秋を予定しています。",
		)}<ul><li>第一部: 手話ダンス</li><li>第二部: 手話コーラス</li></ul>`,
	},
	{
		id: "new-members",
		title: "新しいメンバーを募集しています",
		date: "2026-05-03T01:00:00.000Z",
		content: paragraphs(
			"経験は問いません。見学だけでも歓迎です。",
			'詳しくは<a href="https://example.com">こちら</a>をご覧ください。',
		),
	},
	{
		id: "summer-festival",
		title: "夏祭りのステージに出演します",
		date: "2026-07-20T01:00:00.000Z",
		content: paragraphs("地域の夏祭りで二曲を披露します。"),
	},
	{
		id: "practice-schedule",
		title: "練習日程のお知らせ",
		date: "2026-06-01T01:00:00.000Z",
		content: `<h3>今月の練習</h3>${paragraphs("毎週土曜日の午後に行います。")}`,
	},
	...Array.from({ length: 12 }, (_, index) => ({
		id: `practice-report-${index + 1}`,
		title: `練習レポート 第${index + 1}回`,
		date: new Date(Date.UTC(2025, index, 15, 1)).toISOString(),
		content: paragraphs(`第${index + 1}回の練習を行いました。`),
	})),
];
