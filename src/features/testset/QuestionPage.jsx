import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router'
import { Placeholder } from '../../shared/ui/Placeholder'
import { selectCan } from '../auth'
import { ReviewPanel } from './ReviewPanel'
import { reviewQuestion, selectQuestion, selectTestset } from './testsetSlice'

export function QuestionPage() {
  const { questionId } = useParams()
  const dispatch = useDispatch()
  const question = useSelector(selectQuestion(questionId))
  const { saving } = useSelector(selectTestset)
  const canReview = useSelector(selectCan('testset:review'))

  if (!question) return <Placeholder>Question {questionId} is not in the test set.</Placeholder>

  return (
    <ReviewPanel
      key={question.id}
      question={question}
      canReview={canReview}
      saving={!!saving[question.id]}
      onReview={(status, editedQuestion) => dispatch(reviewQuestion({ id: question.id, status, editedQuestion }))}
    />
  )
}
