import {
  getTeamMembers,
  prepareTeamMember,
} from './teamService'

export async function prepareTeamExport() {

  const members = await getTeamMembers()

  const published = members.filter(
    member => member.status === 'published'
  )

  const team = published.map(member => {

    if (member.consent !== true) {
      throw new Error(
        `Missing consent for ${member.name}.`
      )
    }

    const data = prepareTeamMember(member)

    return {
      id: member.id,
      name: data.name,
      role: data.role,
      country: data.country,
      flag: data.flag,
      image: data.image,
      description: data.description,
      signLanguage: data.signLanguage,
      website: data.website,
      instagram: data.instagram,
      linkedin: data.linkedin,
      youtube: data.youtube,
      displayOrder: data.displayOrder,
      featured: data.featured,
    }
  })

  team.sort((a, b) =>
    a.displayOrder - b.displayOrder ||
    a.name.localeCompare(b.name)
  )

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: team.length,
    team,
  }
}

export function downloadTeamExport(snapshot) {

  if (
    snapshot?.schemaVersion !== 1 ||
    !Array.isArray(snapshot.team) ||
    snapshot.count !== snapshot.team.length
  ) {
    throw new Error('Invalid team export.')
  }

  const blob = new Blob(
    [JSON.stringify(snapshot, null, 2)],
    { type: 'application/json' }
  )

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = 'team-export.json'

  document.body.appendChild(link)

  link.click()
  link.remove()

  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 1000)
}
