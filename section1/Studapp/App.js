let app = angular.module("myApp" , []);

app.controller("myctrl" , ($scope, $http)=>
{

$scope.student = [];
$scope.newstudent = {};
$scope.msg = "";
$scope.SearchText = "";
$scope.sortfiled = "name";
$scope.limittovalue = 5;
// read data

$scope.readdata = () =>
{
    $http.get('/api/readdata').then((res)=>
    {
        $scope.student = res.data;

    })
}
$scope.readdata();


$scope.sethobbies = () =>
{
    $scope.newstudent.hobbies = [];

    if($scope.h1) $scope.newstudent.hobbies.push("reading");
    if($scope.h2) $scope.newstudent.hobbies.push("sport");
    if($scope.h3) $scope.newstudent.hobbies.push("music");

}

$scope.adddata = (student) =>
{
    $http.post('/api/adddata', student).then((res) =>
    {
        $scope.msg = res.data.message;
        $scope.newstudent = {};
        $scope.h1 = $scope.h2 =$scope.h3 = false;
        $scope.readdata();
    })
}


$scope.edit = (s) =>
{
    $scope.newstudent = s;
   
}

$scope.updatedata = (student) =>
{
    $http.put('/api/updatedata/' +student.sid , student).then((res)=>
    {
        $scope.msg = res.data.message;
        $scope.newstudent = {};
        $scope.readdata();
    })
}

$scope.patchdata = (student) =>
{
    $http.patch('/api/patchdata/' +student.sid, student).then((res)=>
    {
        $scope.msg = res.data.message;
        $scope.newstudent = {};
        $scope.readdata();
    })
}

$scope.deletedata = (id) =>
{
    $http.delete('/api/deletedata/'+id).then((res)=>
    {
        $scope.msg = res.data.message;
        $scope.readdata();
    })
}
});