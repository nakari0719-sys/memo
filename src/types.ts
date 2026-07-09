export type Memo = {
  id: string;
  title: string;
  body: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type MemoInput = {
  title: string;
  body: string;
  tags: string[];
};
