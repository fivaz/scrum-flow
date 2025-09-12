import { Board, getBoards } from '@/lib/board.service';
import BoardSelector from '@/components/board-selector-server/board-selector/BoardSelector';

interface BoardSelectorServerProps {
  accessToken: string;
  cloudId: string;
  currentBoard: Board;
}

export default async function BoardSelectorServer({
  accessToken,
  cloudId,
  currentBoard,
}: BoardSelectorServerProps) {
  const boards = await getBoards(accessToken, cloudId);

  return <BoardSelector currentBoard={currentBoard} boards={boards} />;
}
