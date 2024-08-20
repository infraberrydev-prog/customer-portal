import './HealthGoalMobileListView.scss';
import { HealthGoal } from "../HealthGoals";
import { Link } from 'react-router-dom';
import ROUTES_URL from 'routes/constants/routes';

interface IListView {
  list: HealthGoal[];
}
const HealthGoalMobileListView = ({ list }: IListView) => {
  return (
    <div className='hg-mobile-list-view'>
      {list.map((item, index) => {
        return <div key={index} className='hg-mobile-list-item'>
          <Link to={ROUTES_URL.healthGoals.viewHealthGoal} className='link-type'>{item.goal}</Link>
          <div className=''>{item.type}</div>
        </div>;
      })}
    </div>
  );
};

export default HealthGoalMobileListView;
