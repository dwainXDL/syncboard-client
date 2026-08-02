export default function TaskCard( { title, assignee, due, done }) {
  return (
    <article className={done ? 'task-card done' : 'task-card'}>
      <h3>{title} </h3>
      <p> {assignee} | Due {due} </p>
    </article>
  )
}