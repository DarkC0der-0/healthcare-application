import { TelehealthWaitingRoom } from "@/components/telehealth-waiting-room"

export default function WaitingRoomPage({ params }: { params: { id: string } }) {
  return <TelehealthWaitingRoom sessionId={params.id} />
}
