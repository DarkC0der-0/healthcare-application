import twilio from "twilio"

if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_API_KEY || !process.env.TWILIO_API_SECRET) {
  throw new Error("Twilio credentials are not set")
}

const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)

export async function createVideoRoom(uniqueName: string) {
  try {
    const room = await twilioClient.video.v1.rooms.create({
      uniqueName,
      type: "group",
      recordParticipantsOnConnect: false,
    })

    return { roomSid: room.sid, roomName: room.uniqueName }
  } catch (error) {
    console.error("Error creating video room:", error)
    throw error
  }
}

export async function generateAccessToken(identity: string, roomName: string) {
  const AccessToken = twilio.jwt.AccessToken
  const VideoGrant = AccessToken.VideoGrant

  const token = new AccessToken(
    process.env.TWILIO_ACCOUNT_SID!,
    process.env.TWILIO_API_KEY!,
    process.env.TWILIO_API_SECRET!,
    { identity },
  )

  const videoGrant = new VideoGrant({ room: roomName })
  token.addGrant(videoGrant)

  return token.toJwt()
}

export async function endVideoRoom(roomSid: string) {
  try {
    await twilioClient.video.v1.rooms(roomSid).update({ status: "completed" })
    return { success: true }
  } catch (error) {
    console.error("Error ending video room:", error)
    throw error
  }
}
