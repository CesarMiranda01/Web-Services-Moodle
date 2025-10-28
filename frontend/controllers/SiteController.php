<?php
namespace app\controllers;

use yii\web\Controller;
use yii\httpclient\Client;
use Yii;  // ← ESTA LÍNEA FALTA

class SiteController extends Controller
{
    public function actionIndex()
    {
        $model = new \app\models\SearchForm();
        
        return $this->render('index', [
            'model' => $model,
        ]);
    }

    public function actionListCourses()
    {
        $model = new \app\models\SearchForm();
        $coursesList = null;
        
        try {

            $backendUrl = 'http://localhost:4000/api/courses/list-all';

            $client = new Client();
            $response = $client->createRequest()
                ->setMethod('POST')
                ->setUrl($backendUrl)
                ->send();
            
            if ($response->isOk) {
                $result = $response->data;
                if ($result['success']) {
                    $coursesList = $result['courses'];
                    Yii::$app->session->setFlash('success', $result['message']);
                } else {
                    Yii::$app->session->setFlash('error', 'Error al obtener la lista de cursos');
                }
            } else {
                Yii::$app->session->setFlash('error', 'Error al conectar con el servidor');
            }
            
        } catch (\Exception $e) {
            Yii::$app->session->setFlash('error', 'Error: ' . $e->getMessage());
        }
        
        return $this->render('index', [
            'model' => $model,
            'coursesList' => $coursesList,
        ]);
    }

    public function actionSearch()
    {
        $model = new \app\models\SearchForm();
        
        if ($model->load(Yii::$app->request->get()) && $model->validate()) {

            Yii::$app->session->setFlash('success', "Búsqueda realizada: " . $model->searchQuery);
        }
        
        return $this->redirect(['index']);
    }

    public function actionUpdateData()
    {

        Yii::$app->session->setFlash('success', 'Datos actualizados correctamente');
        return $this->redirect(['index']);
    }

    public function actionSearchCourse()
    {
        $model = new \app\models\SearchForm();
        $courseResult = null;
        
        if ($model->load(Yii::$app->request->post()) && $model->validate()) {
            try {

                $backendUrl = 'http://localhost:4000/api/courses/search';
                

                $client = new Client();
                $response = $client->createRequest()
                    ->setMethod('POST')
                    ->setUrl($backendUrl)
                    ->setData(['idnumber' => $model->idnumber])
                    ->send();
                
                if ($response->isOk) {
                    $courseResult = $response->data;
                } else {
                    Yii::$app->session->setFlash('error', 'Error al conectar con el servidor');
                }
                
            } catch (\Exception $e) {
                Yii::$app->session->setFlash('error', 'Error: ' . $e->getMessage());
            }
        }
        
        return $this->render('index', [
            'model' => $model,
            'courseResult' => $courseResult,
        ]);
    } 

    public function actionUpdateGrades()
    {
        $courseId = Yii::$app->request->post('courseId');
        $idNumber = Yii::$app->request->post('idNumber');
        
        echo "[SiteController] courseId = $courseId, idNumber = $idNumber<br>";
        
        if ($courseId && $idNumber) {
            try {
                $backendUrl = 'http://localhost:4000/api/courses/update-grades';
                
                $client = new Client();
                $response = $client->createRequest()
                    ->setMethod('POST')
                    ->setUrl($backendUrl)
                    ->setFormat(Client::FORMAT_JSON)
                    ->setData([
                        'courseId' => $courseId,
                        'idNumber' => $idNumber
                    ])
                    ->send();
                
                if ($response->isOk) {
                    $result = $response->data;
                    Yii::$app->session->setFlash('success', $result['message']);
                } else {
                    Yii::$app->session->setFlash('error', 'Error al conectar con el servidor');
                }
                
            } catch (\Exception $e) {
                Yii::$app->session->setFlash('error', 'Error: ' . $e->getMessage());
            }
        } else {
            Yii::$app->session->setFlash('error', 'Datos del curso no recibidos, primero debe buscar y encontrar el curso');
        }
        
        return $this->redirect(['index']);
    }

}