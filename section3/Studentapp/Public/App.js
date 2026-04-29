let app = angular.module("myApp" , []);

app.controller("myctrl" , ($scope , $http) =>
{
    $scope.student = [];
    $scope.newstudent = {};
    $scope.msg = "";


    $scope.readdata  = () =>
    {
        $http.get('/api/studentdata').then((res)=>
        {
            $scope.student = res.data;
        });
    };
    $scope.readdata();


    $scope.adddata = (student) =>
    {
        $http.post('/api/adddata' , student).then((res)=>
        {
            $scope.msg = res.data.message;
            $scope.newstudent=  {};
            $scope.readdata();
        })
    }

    // delete 

    $scope.deletedata = (id) =>
    {
        $http.delete('/api/deletedata/ ' + id ).then((res)=>
        {
            $scope.msg = res.data.message;
            $scope.readdata();
        })
    }

    $scope.edit = (s) =>
    {
        $scope.newstudent = s;
    }

    $scope.updatedata = (student) =>
    {
        $http.put('/api/updatedata/'+ student.sid , student).then((res) =>
        {
            $scope.msg = res.data.message;
            $scope.newstudent = {};
            $scope.readdata();
        })
    }
})


