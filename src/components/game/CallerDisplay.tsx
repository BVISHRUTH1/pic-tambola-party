import { Card } from "@/components/ui/card";
import { GameImage } from "@/pages/Index";

interface CallerDisplayProps {
  currentCall: GameImage | null;
  calledItems: GameImage[];
}

const CallerDisplay = ({ currentCall, calledItems }: CallerDisplayProps) => {
  const recentCalls = calledItems.slice(-3).reverse();

  return (
    <Card className="p-6 flex flex-col shadow-card bg-gradient-card border-2 border-white/20">
      <h2 className="text-2xl font-bold mb-4 text-center text-game-purple">📢 Current Call</h2>

      {/* Current Call */}
      <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-2xl p-6 mb-6 min-h-[300px] flex items-center justify-center shadow-soft border-2 border-game-purple/30">
        {currentCall ? (
          <div className="text-center">
            {currentCall.emoji && (
              <div className="text-9xl mb-4">{currentCall.emoji}</div>
            )}
            {currentCall.imageUrl && (
              <img
                src={currentCall.imageUrl}
                alt={currentCall.desc}
                className="w-64 h-64 object-cover rounded-lg mx-auto"
              />
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-2">🎲</div>
            <p className="text-xl font-semibold">Ready!</p>
          </div>
        )}
      </div>

      {/* Recent Calls */}
      <div>
        <h3 className="text-xl font-bold mb-3 text-game-purple">Recent Calls:</h3>
        <div className="space-y-3">
          {recentCalls.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-purple-50 dark:from-card dark:to-purple-900 rounded-xl p-4 shadow-soft hover:shadow-card flex items-center justify-center border-2 border-game-purple/20 transition-all duration-300"
            >
              {item.emoji && <div className="text-5xl">{item.emoji}</div>}
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.desc}
                  className="w-20 h-20 object-cover rounded"
                />
              )}
            </div>
          ))}
          {recentCalls.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No calls yet
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default CallerDisplay;
