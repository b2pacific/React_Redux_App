import React from 'react';
import { useSelector } from 'react-redux';

export default function User() {
    const profil = useSelector(state => state);
    return (
        <div>
            <h5>Name -&gt; {profil.name}</h5>
            <h5>Username -&gt; {profil.username}</h5>
        </div>
    )
}


// export default class User extends Component {
//     render() {

//         const profile = useSelector(state => state.profile);
//         return (
//             <div>
//                 <h5>Name -&gt; {profile.name}</h5>
//                 <h5>Username -&gt; {profile.username}</h5>
//             </div>
//         )
//     }
// }
