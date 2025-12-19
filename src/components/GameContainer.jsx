import StartScreen from "@/components/game/StartScreen";
import PlayScreen from "@/components/game/PlayScreen";
import WinScreen from "@/components/game/WinScreen";
import Leaderboard from "@/components/leaderboard/Leaderboard";
import {useEffect, useState} from "react";
import {GameAPI} from "@/lib/apiService";

export default function GameContainer() {
    const [gateState, setGateState] = useState('start');
    const [targetNumber, setTargetNumber] = useState(0);
    const [guess, setGuess] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [hint, setHint] = useState('');
    const [playerName, setPlayerName] = useState('');
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(false);

    // DB 에 저장된 점수 보드 가져와 사람들의 점수들 확인하기
    const loadLeaderBoard = async () => {
        const scores = await GameAPI.getScores();
        setLeaderboard(scores);
    };

    useEffect(() => {
        loadLeaderBoard()
    }, []);

    const startGame = () => {
        if(!playerName.trim()){
            alert("이름을 입력해주세요.");
            return;
        }

        const random = Math.floor(Math.random() * 100 + 1);
        setTargetNumber(random);
        setGateState('playing');
        setAttempts(0);
        setGuess('');
        setHint('1과 100 사이의 숫자를 맞춰보세요');
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 text-center mb-8 mt-4 tracking-tight">
                    숫자 맞추기
                </h1>

                <div className="grid md:grid-cols-2 gap-6 items-start">
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                        {gameState === 'start' && (
                            <StartScreen
                                playerName={playerName}
                                setPlayerName={setPlayerName}
                                onStart={startGame}
                            />
                        )}

                        {gameState === 'playing' && (
                            <PlayScreen
                                playerName={playerName}
                                hint={hint}
                                attempts={attempts}
                                guess={guess}
                                setGuess={setGuess}
                                onGuess={makeGuess}
                            />
                        )}

                        {gameState === 'won' && (
                            <WinScreen
                                hint={hint}
                                targetNumber={targetNumber}
                                loading={loading}
                                onReset={resetGame}
                            />
                        )}
                    </div>

                    <Leaderboard scores={leaderboard} />
                </div>

                <div className="text-center mt-12 text-gray-400 text-xs">
                    <p>데이터는 PostgreSQL DB에 저장됩니다.</p>
                </div>
            </div>
        </div>
    );
}